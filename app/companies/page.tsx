"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCompany } from "@/lib/companyService";
import { getAllCompanies } from "@/lib/companyService";
import { useDebounce } from "@/lib/useDebounce";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import CompanyForm from "./CompanyForm";
import { updateCompany } from "@/lib/companyService";
import { useToast } from "@/components/ui/Toast";
import { IMAGE_BASE_URL } from "@/lib/baseurl";

export default function CompaniesPage() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [industryFilter, setIndustryFilter] = useState("ALL")
    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState<any>(null);
    const { show } = useToast();

    const { data = [], isLoading } = useQuery({
        queryKey: ["companies"],
        queryFn: getAllCompanies,
    });
    const nextCompanyCode = `CMP${Math.max(...data.map((c: { compcd: string; }) => parseInt(c.compcd.replace('CMP', '')) || 0)) + 1}`;

    const filteredData = data.filter((company: any) => {
        const matchesSearch =
            company.companynm?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            company.email?.toLowerCase().includes(debouncedSearch.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" || company.status === statusFilter;

        const matchesIndustry =
            industryFilter === "ALL" || company.industry === industryFilter;

        return matchesSearch && matchesStatus && matchesIndustry;
    });

    const queryClient = useQueryClient();
    const createMutation = useMutation({
        mutationFn: ({ company, image }: any) =>
            createCompany(company, image),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, company, image }: any) =>
            updateCompany(id, company, image),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });

    const handleExportCSV = () => {
        if (!filteredData.length) return;

        const headers = [
            "Code",
            "Company Name",
            "Email",
            "Industry",
            "License",
            "User Limit",
            "Status",
        ];

        const rows = filteredData.map((c: any) => [
            c.compcd,
            c.companynm,
            c.email,
            c.industry,
            c.licType,
            c.userLimit,
            c.status,
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers, ...rows].map((e) => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "companies.csv");
        document.body.appendChild(link);
        link.click();
    };

    return (
        <div className="p-8 space-y-6 bg-gray-50 h-screen">
            {/* 🔹 Top Heading Section */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-800">
                    Company Management</h1>
                <Button className="rounded-none bg-blue-400 hover:bg-blue-500 text-white" onClick={() => {
                    setEditData(null);
                    setOpen(true);
                }}
                >
                    + Add Company</Button>
            </div>

            {/* 🔹 Filter + Search + Export Row */}
            <div className="flex justify-between items-center border border-gray-200 p-4 bg-white">

                {/* Left Filters */}
                <div className="flex gap-4">

                    {/* Status Dropdown */}
                    <Select onValueChange={setStatusFilter} defaultValue="ALL">
                        <SelectTrigger className="w-40 rounded-none">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All</SelectItem>
                            <SelectItem value="ACTIVE">Active</SelectItem>
                            <SelectItem value="INACTIVE">Inactive</SelectItem>
                        </SelectContent>
                    </Select>

                    {/* Industry Dropdown */}
                    <Select onValueChange={setIndustryFilter} defaultValue="ALL">
                        <SelectTrigger className="w-56 rounded-none">
                            <SelectValue placeholder="Industry" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All Industries</SelectItem>
                            <SelectItem value="Energy">Energy</SelectItem>
                            <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                            <SelectItem value="IT">IT</SelectItem>
                            <SelectItem value="Pharmaceutical">Pharmaceutical</SelectItem>
                            <SelectItem value="Healthcare">Healthcare</SelectItem>
                            <SelectItem value="Information Technology">
                                Information Technology
                            </SelectItem>
                        </SelectContent>
                    </Select>

                </div>

                {/* Right Search + Export */}
                <div className="flex gap-4">
                    <Input
                        placeholder="Search company..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-64 rounded-none"
                    />
                    <Button
                        variant="outline"
                        className="rounded-none"
                        onClick={handleExportCSV}
                    >
                        Export CSV
                    </Button>

                </div>
            </div>

            {/* 🔹 Table Section */}
            <div className="border border-gray-200 bg-white">
                <div className="overflow-y-auto h-140">
                    <table className="w-full border-collapse overflow-y-auto table-fixed">
                        <thead className="bg-white">
                            <tr>
                                <th className="w-25 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Code</th>
                                <th className="w-20 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Logo</th>
                                <th className="sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Company Name</th>
                                <th className="sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Email</th>
                                <th className="w-50 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Industry</th>
                                <th className="w-25 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >License</th>
                                <th className="w-25 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >User Limit</th>
                                <th className="w-25 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Status</th>
                                <th className="w-20 sticky top-0 bg-gray-50 border-b border-gray-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-600"
                                >Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={8} className="px-4 py-3">Loading...</td>
                                </tr>
                            ) : (
                                filteredData.map((company: any) => (
                                    <tr key={company.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                        <td className="px-4 py-2">{company.compcd}</td>
                                        <td className="px-4 py-2">
                                            {company.image ? (
                                                <img
                                                    src={company.image.startsWith("data:") ? company.image : `${IMAGE_BASE_URL}${company.image}`}
                                                    alt="logo"
                                                    className="h-8 w-8 object-cover border"
                                                />
                                            ) : (
                                                <div className="h-8 w-8 bg-gray-200" />
                                            )}
                                        </td>
                                        <td className="px-4 py-2 font-medium"><div className="w-[200px] truncate" title={company.companynm}>
                                            {company.companynm}
                                        </div></td>
                                        <td className="px-4 py-2">{company.email}</td>
                                        <td className="px-4 py-2">{company.industry}</td>
                                        <td className="px-4 py-2">{company.licType}</td>
                                        <td className="px-4 py-2 text-center">{company.userLimit}</td>
                                        <td className="px-4 py-2 text-center">
                                            <span
                                                className={`px-2 py-1 text-xs font-medium ${company.status === "ACTIVE"
                                                    ? "text-green-700"
                                                    : "text-gray-500"
                                                    }`}
                                            >
                                                {company.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2 text-center">
                                            <button className="text-blue-600 hover:underline text-sm"
                                                onClick={() => {
                                                    setEditData(company);
                                                    setOpen(true);
                                                }}>
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <CompanyForm
                open={open}
                onClose={() => setOpen(false)}
                defaultValues={editData}
                nextCompanyCode={nextCompanyCode}
                onSubmit={(values: any, image: BinaryType) => {
                    if (editData) {
                        updateMutation.mutate(
                            { id: editData.id, company: values, image },
                            {
                                onSuccess: () => show("Company updated successfully")
                            }
                        );
                    } else {
                        createMutation.mutate(
                            { company: values, image },
                            {
                                onSuccess: () => show("Company added successfully")
                            }
                        );
                    }
                    setOpen(false);
                }}
            />
            {
                !isLoading && filteredData.length === 0 && (
                    <div className="text-center text-sm text-muted-foreground">
                        No companies found.
                    </div>
                )
            }
        </div >
    );
}
