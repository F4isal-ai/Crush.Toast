import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      email === "admin@ropangstory.com" &&
      password === "123456"
    ) {

      Swal.fire({

        icon: "success",

        title: "Login Berhasil",

        timer: 1200,

        showConfirmButton: false,

      });

      localStorage.setItem("admin", "true");

      setTimeout(() => {

        navigate("/admin");

      }, 1200);

    } else {

      Swal.fire({

        icon: "error",

        title: "Login Gagal",

        text: "Email atau Password salah",

      });

    }

  };

  return (

    <div className="min-h-screen bg-[#FFF8F0] flex justify-center items-center">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-3xl font-bold text-center text-[#8B4513]">

          Admin Login

        </h1>

        <p className="text-center text-gray-500 mt-2">

          Ropang Story Dashboard

        </p>

        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

          className="w-full border rounded-xl p-3 mt-8"

        />

        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          className="w-full border rounded-xl p-3 mt-4"

        />

        <button

          type="submit"

          className="w-full mt-6 bg-[#8B4513] hover:bg-[#6F360F] text-white p-3 rounded-xl"

        >

          Login

        </button>

      </form>

    </div>

  );

}