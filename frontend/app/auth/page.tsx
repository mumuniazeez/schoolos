"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Info, LogIn, PlusCircle } from "lucide-react";
import Image from "next/image";
import * as api from "@/lib/api";
import { SignupDto } from "@/lib/api";
import { useState } from "react";
import { register } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";

const schools = [
  { label: "Select a school", value: null },
  { label: "Test School 1", value: "apple" },
  { label: "Test School 2", value: "banana" },
  { label: "Test School 3", value: "blueberry" },
  { label: "Test School 4", value: "grapes" },
  { label: "Test School 5", value: "pineapple" },
];

function AuthPage() {
  const [registerFormData, setRegisterFormData] = useState<SignupDto>({
    address: "",
    adminFirstName: "",
    adminLastName: "",
    email: "",
    ministryAccreditationNumber: "",
    motto: "",
    name: "",
    password: "",
    phoneNumber: "",
  });
  return (
    <div className="flex w-full justify-center bg-[#fcfdfe] py-20">
      <div className="w-[40%] space-y-5">
        <div className="flex flex-col item-center justify-center text-center">
          <Image
            src={"/logo.png"}
            alt="SchoolOS Logo"
            className="mx-auto"
            width={50}
            height={50}
          />
          <h1 className="text-2xl font-bold">SchoolOS Multi-School Platform</h1>
          <p>Institution Onboarding & School Management</p>
        </div>
        <div className="border bg-white p-3 rounded-2xl">
          <Tabs defaultValue={"register"}>
            <TabsList className={"w-full"}>
              <TabsTrigger value={"login"}>
                <LogIn /> Portal Signin
              </TabsTrigger>
              <TabsTrigger value={"register"}>
                <PlusCircle /> Register Your School
              </TabsTrigger>
            </TabsList>
            <TabsContent value={"login"}>
              <form action="">
                <FieldGroup>
                  <Field>
                    <FieldLabel>Select School Institution</FieldLabel>
                    <Select items={schools}>
                      <SelectTrigger className={"w-full"}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {schools.map((school) => (
                          <SelectItem key={school.value} value={school.value}>
                            {school.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel>Email Address or Admission Number</FieldLabel>
                    <Input
                      type="text"
                      placeholder="username@schoolname.sch.ng"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Password</FieldLabel>
                    <Input type="password" placeholder="Enter Password" />
                  </Field>
                  <Field>
                    <div className="bg-[#f9fbfd] rounded-2xl p-3 flex gap-2">
                      <Info />
                      <p className="text-xs text-[#64738a]">
                        <span className="font-semibold">
                          Account Access Notice
                        </span>
                        : Students, Teachers, and Parents receive login
                        credentials directly from their school administrator. If
                        you represent a new school, switch to{" "}
                        <span className="font-semibold">
                          Register Your School
                        </span>{" "}
                        to create your school portal.
                      </p>
                    </div>
                  </Field>
                  <Field>
                    <Button>
                      Sign In <LogIn />
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            </TabsContent>
            <TabsContent value={"register"}>
              <FieldGroup>
                <FieldGroup>
                  <p className="font-semibold border-b">1. School Details</p>

                  <Field>
                    <FieldLabel>Official School Name *</FieldLabel>
                    <Input
                      type="text"
                      placeholder="Enter School Name"
                      required
                      value={registerFormData.name}
                      onChange={(e) =>
                        setRegisterFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>School Code (Acronym) *</FieldLabel>
                      <Input type="text" placeholder="Enter School Name" />
                    </Field>
                    <Field>
                      <FieldLabel>Motto / Tagline</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Enter School Name"
                        required
                        value={registerFormData.motto}
                        onChange={(e) =>
                          setRegisterFormData((prev) => ({
                            ...prev,
                            motto: e.target.value,
                          }))
                        }
                      />
                    </Field>
                    <Field>
                      <FieldLabel>City / Municipality *</FieldLabel>
                      <Input type="text" placeholder="Enter School Name" />
                    </Field>
                    <Field>
                      <FieldLabel>State / Province *</FieldLabel>
                      <Input type="text" placeholder="Enter School Name" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel>Campus Address (Optional)</FieldLabel>
                    <Input type="text" placeholder="Enter School Name" />
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <p className="font-semibold border-b">
                    2. School Administrator Account (You)
                  </p>

                  <Field>
                    <FieldLabel>Administrator Full Name *</FieldLabel>
                    <Input type="text" placeholder="Enter School Name" />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel>Official Email Address *</FieldLabel>
                      <Input type="email" placeholder="Enter School Name" />
                    </Field>
                    <Field>
                      <FieldLabel>Phone Number</FieldLabel>
                      <Input type="tel" placeholder="Enter School Name" />
                    </Field>
                    <Field>
                      <FieldLabel>Admin Password *</FieldLabel>
                      <Input type="password" placeholder="Enter School Name" />
                    </Field>
                    <Field>
                      <FieldLabel>Confirm Password *</FieldLabel>
                      <Input type="password" placeholder="Enter School Name" />
                    </Field>
                  </div>
                </FieldGroup>
                <Field>
                  <Button>
                    <CheckCircle /> Register School & Enter Admin Dashboard
                  </Button>
                </Field>
              </FieldGroup>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
