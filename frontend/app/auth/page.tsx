import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info, LogIn, PlusCircle } from "lucide-react";
import Image from "next/image";

const schools = [
  { label: "Select a school", value: null },
  { label: "Test School 1", value: "apple" },
  { label: "Test School 2", value: "banana" },
  { label: "Test School 3", value: "blueberry" },
  { label: "Test School 4", value: "grapes" },
  { label: "Test School 5", value: "pineapple" },
];

function page() {
  return (
    <div className="flex w-full justify-center bg-[#fcfdfe] py-20">
      <div className="w-[50%] space-y-5">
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
          <Tabs defaultValue={"login"}>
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
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default page;
