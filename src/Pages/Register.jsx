import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
// import * as zod from 'zod'
import { sendRegisterData } from "../Services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/registerSchema";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    //x is object contain  methods
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });
  const navigate = useNavigate();
  async function signUp(userData) {
    setLoading(true);

    const response = await sendRegisterData(userData);
    if (response.message) {
      navigate("/login");
    } else {
      setApiError(response.error);
    }
    setLoading(false);
  }

  return (
    <>
      <div className="bg-white rounded-3xl shadow-2xl py-10 px-6 min-w-md">
        <h1 className="text-3xl mb-4 text-center">Register Now</h1>

        <form onSubmit={handleSubmit(signUp)} className="flex flex-col gap-4">
          <Input
            isInvalid={Boolean(errors.name)}
            errorMessage={errors.name?.message}
            variant="bordered"
            label="Name"
            {...register("name")}
            type="text"
          />
          {/* {errors.name&&  <p>{errors.name?.message}</p>} */}

          <Input
            isInvalid={Boolean(errors.email && touchedFields.email)}
            errorMessage={errors.email?.message}
            variant="bordered"
            label="Email"
            {...register("email")}
            type="email"
          />

          <Input
            isInvalid={Boolean(errors.password && touchedFields.password)}
            errorMessage={errors.password?.message}
            variant="bordered"
            label="password"
            {...register("password")}
            type="password"
          />

          <Input
            isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
            errorMessage={errors.rePassword?.message}
            variant="bordered"
            label="rePassword"
            {...register("rePassword")}
            type="password"
          />

          <div className="flex gap-4">
            <Input
              isInvalid={Boolean(
                errors.dateOfBirth && touchedFields.dateOfBirth
              )}
              errorMessage={errors.dateOfBirth?.message}
              variant="bordered"
              label="dateOfBirth"
              {...register("dateOfBirth")}
              type="date"
            />

            <Select
              isInvalid={Boolean(errors.gender && touchedFields.gender)}
              errorMessage={errors.gender?.message}
              variant="bordered"
              label="Select your Gender"
              {...register("gender")}
            >
              <SelectItem key={"male"}>Male</SelectItem>

              <SelectItem key={"female"}>Female</SelectItem>
            </Select>
          </div>
          <Button isLoading={loading} type="submit">
            Register
          </Button>
          <div>
            if you have account,{" "}
            <Link to={"/login"} className="text-blue-700">
              Sign in
            </Link>{" "}
          </div>
          {apiError && (
            <span className="text-center text-red-500">{apiError}</span>
          )}
        </form>
      </div>
    </>
  );
}
