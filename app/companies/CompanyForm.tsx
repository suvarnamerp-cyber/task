"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IMAGE_BASE_URL } from "@/lib/baseurl";

const companySchema = z.object({
    compcd: z.string().nonempty(),
    companynm: z.string().nonempty(),
    email: z.string().email(),
    industry: z.string().nonempty(),
    licType: z.string(),
    userLimit: z.number().min(1),
    status: z.enum(["ACTIVE", "INACTIVE"]),
});

export default function CompanyForm({ open, onClose, onSubmit, defaultValues, nextCompanyCode }: any) {
    const form = useForm({
        resolver: zodResolver(companySchema),
        defaultValues: defaultValues || {
            compcd: nextCompanyCode || "",
            companynm: "",
            industry: "",
            email: "",
            phone: "",
            licType: "Enterprise",
            status: "ACTIVE",
            userLimit: 1,
        },
    });

    const [imageFile, setImageFile] = useState<File | undefined>();
    const [preview, setPreview] = useState<string | null>(null);

    // Reset form for Add vs Edit
    useEffect(() => {
        if (!defaultValues) {
            form.reset({
                compcd: nextCompanyCode || "",
                companynm: "",
                industry: "",
                email: "",
                phone: "",
                licType: "Enterprise",
                status: "ACTIVE",
                userLimit: 1,
            });
            setPreview(null);
            setImageFile(undefined);
        } else {
            form.reset(defaultValues);
            setPreview(
                defaultValues?.image
                    ? `${IMAGE_BASE_URL}${defaultValues.image}`
                    : null
            );

        }
    }, [defaultValues, nextCompanyCode, form]);

    const handleImageChange = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };
    const submit = (values: any) => {
        onSubmit(values, imageFile);
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="rounded-none max-w-lg">
                <DialogHeader>
                    <DialogTitle>{defaultValues ? "Edit Company" : "Add Company"}</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(submit)} className="space-y-4">
                        {/* Company Code */}
                        <FormField
                            control={form.control}
                            name="compcd"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Company Code</FormLabel>
                                    <FormControl>
                                        <Input {...field} disabled />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Company Name */}
                        <FormField
                            control={form.control}
                            name="companynm"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Company Name</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Email */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Industry Dropdown */}
                        <FormField
                            control={form.control}
                            name="industry"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Industry</FormLabel>
                                    <FormControl>
                                        <select {...field} className="border rounded-none w-full px-2 py-1">
                                            <option value="">Select Industry</option>
                                            <option value="Energy">Energy</option>
                                            <option value="Manufacturing">Manufacturing</option>
                                            <option value="IT">IT</option>
                                            <option value="Healthcare">Healthcare</option>
                                            <option value="Pharmaceutical">Pharmaceutical</option>
                                        </select>
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* License (locked) */}
                        <FormField
                            control={form.control}
                            name="licType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>License Type</FormLabel>
                                    <FormControl>
                                        <Input {...field} value="Enterprise" disabled />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        {/* User Limit */}
                        <FormField
                            control={form.control}
                            name="userLimit"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>User Limit</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Status Dropdown */}
                        <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Status</FormLabel>
                                    <FormControl>
                                        <select {...field} className="border rounded-none w-full px-2 py-1">
                                            <option value="">Select Status</option>
                                            <option value="ACTIVE">Active</option>
                                            <option value="INACTIVE">Inactive</option>
                                        </select>
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        {/* Image Upload */}
                        <div>
                            <label className="text-sm font-medium">Company Logo</label>
                            <Input type="file" accept="image/*" onChange={handleImageChange} />
                            {preview && (
                                <img
                                    src={preview}
                                    alt="preview"
                                    className="mt-2 h-16 w-16 object-cover border"
                                />
                            )}
                        </div>

                        <Button type="submit" className="w-full rounded-none bg-blue-600 text-white">
                            {defaultValues ? "Update Company" : "Create Company"}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
