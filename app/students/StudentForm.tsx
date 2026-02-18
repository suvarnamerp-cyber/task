"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";

const studentSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(2, "Name is required"),
    studentClass: z.string().min(1, "Class is required"),
});

type StudentFormValues = z.infer<typeof studentSchema>;

interface StudentFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (values: StudentFormValues, image: File | undefined) => void;
    defaultValues?: StudentFormValues | null;
    nextStudentId?: string;
}

export default function StudentForm({
    open,
    onClose,
    onSubmit,
    defaultValues,
    nextStudentId,
}: StudentFormProps) {
    const [imageFile, setImageFile] = useState<File | undefined>();
    const [preview, setPreview] = useState<string | null>(null);

    const form = useForm<StudentFormValues>({
        resolver: zodResolver(studentSchema),
        defaultValues: {
            id: "",
            name: "",
            studentClass: "",
        },
    });

    const {
        formState: { isSubmitting },
    } = form;

    // ✅ Proper Reset Logic
    useEffect(() => {
        if (!open) {
            form.reset();
            setImageFile(undefined);
            setPreview(null);
            return;
        }

        if (defaultValues) {
            form.reset(defaultValues);
        } else {
            form.reset({
                id: nextStudentId || "",
                name: "",
                studentClass: "",
            });
        }
    }, [open, defaultValues, nextStudentId, form]);

    const handleImageChange = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const submit = (values: StudentFormValues) => {
        onSubmit(values, imageFile);
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(val) => {
                if (!val) onClose();
            }}
        >
            <DialogContent className="rounded-none max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {defaultValues ? "Edit Student" : "Add Student"}
                    </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
                        {/* ID */}
                        <FormField
                            control={form.control}
                            name="id"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Student ID</FormLabel>
                                    <FormControl>
                                        <Input {...field} disabled />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        {/* Name */}
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Student Name</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* ✅ Class Dropdown */}
                        <FormField
                            control={form.control}
                            name="studentClass"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Class</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Class" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="8th Grade">8th Grade</SelectItem>
                                            <SelectItem value="9th Grade">9th Grade</SelectItem>
                                            <SelectItem value="10th Grade">10th Grade</SelectItem>
                                            <SelectItem value="11th Grade">11th Grade</SelectItem>
                                            <SelectItem value="12th Grade">12th Grade</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Image */}
                        <div>
                            <label className="text-sm font-medium">
                                Student Image
                            </label>
                            <Input type="file" accept="image/*" onChange={handleImageChange} />
                            {preview && (
                                <img
                                    src={preview}
                                    alt="preview"
                                    className="mt-2 h-16 w-16 object-cover border"
                                />
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-none bg-blue-600 text-white"
                        >
                            {isSubmitting
                                ? "Saving..."
                                : defaultValues
                                    ? "Update Student"
                                    : "Create Student"}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}