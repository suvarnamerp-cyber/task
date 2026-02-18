"use client";

import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    getAllStudents,
    createStudent,
    updateStudent,
    deleteStudent,
} from "@/lib/studentService";
import { useDebounce } from "@/lib/useDebounce";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import StudentForm from "./StudentForm";
import { useToast } from "@/components/ui/Toast";

export default function StudentsPage() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState<any>(null);
    const { show, dismiss } = useToast();
    const queryClient = useQueryClient();

    /* ================= FETCH ================= */
    const { data = [], isLoading } = useQuery({
        queryKey: ["students"],
        queryFn: getAllStudents,
    });

    /* ================= SAFE ID ================= */
    const nextStudentId = useMemo(() => {
        if (!data.length) return "Stu0001";

        const maxId = Math.max(
            ...data.map((s: any) =>
                parseInt(s.id?.replace("Stu", "") || "0")
            )
        );

        return `Stu${String(maxId + 1).padStart(4, "0")}`;
    }, [data]);

    /* ================= FILTER ================= */
    const filteredData = useMemo(() => {
        return (data as any[]).filter((student: any) => {
            const matchesSearch = student.name
                ?.toLowerCase()
                .includes(debouncedSearch.toLowerCase());

            const matchesStatus =
                statusFilter === "ALL" ||
                student.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [data, debouncedSearch, statusFilter]);

    /* ================= CREATE ================= */
    const createMutation = useMutation({
        mutationFn: createStudent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            show("Student created successfully");
        },
        onError: () => {
            show("Failed to create student");
        },
    });

    /* ================= UPDATE ================= */
    const updateMutation = useMutation({
        mutationFn: ({ id, student }: any) =>
            updateStudent(id, student),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            show("Student updated successfully");
        },
        onError: () => {
            show("Failed to update student");
        },
    });

    /* ================= DELETE ================= */
    const deleteMutation = useMutation({
        mutationFn: deleteStudent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["students"] });
            show("Student deleted successfully");
        },
        onError: () => {
            show("Failed to delete student");
        },
    });

    /* ================= CONFIRM DELETE ================= */
    const handleDelete = (id: string, name: string) => {
        const toastId = show(
            <div className="space-y-3">
                <p className="text-sm">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold">{name}</span>?
                </p>

                <div className="flex justify-end gap-2">
                    <button
                        className="px-3 py-1 text-xs border rounded"
                        onClick={() => dismiss(toastId)}
                    >
                        Cancel
                    </button>

                    <button
                        className="px-3 py-1 text-xs bg-red-600 text-white rounded"
                        onClick={() => {
                            deleteMutation.mutate(id);
                            dismiss(toastId);
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="p-8 space-y-6 bg-gray-50 h-screen">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">
                    Student Management
                </h1>

                <Button
                    className="bg-blue-600 text-white rounded-none"
                    onClick={() => {
                        setEditData(null);
                        setOpen(true);
                    }}
                >
                    + Add Student
                </Button>
            </div>

            {/* Filters */}
            <div className="flex justify-between items-center bg-white p-4 border">
                <Select
                    onValueChange={setStatusFilter}
                    defaultValue="ALL"
                >
                    <SelectTrigger className="w-40 rounded-none">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All</SelectItem>
                        <SelectItem value="ACTIVE">Active</SelectItem>
                        <SelectItem value="INACTIVE">Inactive</SelectItem>
                    </SelectContent>
                </Select>

                <Input
                    placeholder="Search student..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-64 rounded-none"
                />
            </div>

            {/* Table */}
            <div className="bg-white border overflow-y-auto h-[500px]">
                <table className="w-full border-collapse">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left text-xs uppercase">
                                Student ID
                            </th>
                            <th className="px-4 py-2 text-left text-xs uppercase">
                                Name
                            </th>
                            <th className="px-4 py-2 text-left text-xs uppercase">
                                Class
                            </th>
                            <th className="px-4 py-2 text-center text-xs uppercase">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={4} className="text-center py-4">
                                    Loading...
                                </td>
                            </tr>
                        ) : filteredData.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="text-center py-4">
                                    No students found.
                                </td>
                            </tr>
                        ) : (
                            filteredData.map((student: any) => (
                                <tr
                                    key={student.id}
                                    className="border-b hover:bg-gray-50"
                                >
                                    <td className="px-4 py-2">{student.id}</td>
                                    <td className="px-4 py-2">{student.name}</td>
                                    <td className="px-4 py-2">{student.studentClass}</td>

                                    <td className="px-4 py-2 text-center space-x-3">
                                        <button
                                            className="text-blue-600 text-sm hover:underline"
                                            onClick={() => {
                                                setEditData(student);
                                                setOpen(true);
                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="text-red-600 text-sm hover:underline"
                                            onClick={() =>
                                                handleDelete(student.id, student.name)
                                            }
                                            disabled={deleteMutation.isPending}                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <StudentForm
                open={open}
                onClose={() => setOpen(false)}
                defaultValues={editData}
                nextStudentId={nextStudentId}
                onSubmit={(values, image) => {
                    const payload = {
                        ...values,
                        image,
                    };

                    if (editData) {
                        updateMutation.mutate({
                            id: editData.id,
                            student: payload,
                        });
                    } else {
                        createMutation.mutate(payload);
                    }

                    setOpen(false);
                }}
            />
        </div>
    );
}