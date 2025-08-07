"use client"
import { useRouter } from "next/navigation";
import { useForm, Controller, SubmitHandler, set } from "react-hook-form";
import { TextInput } from "@mantine/core";
import { setCookie } from "cookies-next";
import { ApiLogin } from "../../api/Login";
import showNotify from "../../utils/notify";
interface LoginForm {
    email: string;
    password: string;
}

const AdminLogin = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const router = useRouter();

    const handleLogin: SubmitHandler<LoginForm> = async (data) => {
        try {
            const res = await ApiLogin(data);

            if (res?.data?.user?.id) {
                const user = {
                    id: res?.data?.id,
                    email: res?.data?.email,
                    username: res?.data?.username,
                    role: res?.data?.role || "ADMIN",
                };
                setCookie("role",res?.data?.role)
                setCookie("token", res?.data?.accessToken);
                setCookie("user", JSON.stringify(user));

                router.push("/admin");
            } else {
                showNotify("error", "Wrong credentials");
                
            }
        } catch (error:any) {
            showNotify("error",error );
            
        }
    };

    return (
        <div className="w-screen bg-[#efeeee] flex items-center justify-center  pt-28 ">
            <div className="w-full max-w-md p-8 ">
                <h2 className="text-2xl font-bold text-center">
                    Login To Diverse Creations
                </h2>

                {errors.email && (
                    <div className=" text-red-600">{errors.email.message}</div>
                )}

                <form onSubmit={handleSubmit(handleLogin)}>
                    <div className="mt-4 border-[#efeeee]">
                        <Controller
                            name="email"
                            control={control}
                            defaultValue=""
                            rules={{ required: "Username is required" }}
                            render={({ field }) => (
                                <TextInput
                                    type="email"
                                    id="username"
                                    {...field}
                                    className="w-full px-4 py-2 border  rounded "
                                    placeholder="Enter your username"
                                />
                            )}
                        />
                        {errors.email && (
                            <div className="text-red-600">
                                {errors.email.message}
                            </div>
                        )}
                    </div>

                    <div className="mt-4">
                        <Controller
                            name="password"
                            control={control}
                            defaultValue=""
                            rules={{ required: "Password is required" }}
                            render={({ field }) => (
                                <TextInput
                                    type="password"
                                    id="password"
                                    {...field}
                                    className="w-full px-4 py-2 border rounded "
                                    placeholder="Enter your password"
                                />
                            )}
                        />
                        {errors.password && (
                            <div className="text-red-600">
                                {errors.password.message}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full px-4 py-2 mt-4 text-white cursor-pointer bg-blue-500 rounded "
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;

