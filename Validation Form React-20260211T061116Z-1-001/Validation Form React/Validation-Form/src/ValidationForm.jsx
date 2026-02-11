import React from "react";
import { useForm } from "react-hook-form";

const ValidationForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const singup = (result) => {
    console.log(result);
    reset();
  };

  return (
    <>
      <div className="container mt-4 w-50 shadow p-4 rounded bg-dark text-white">
        <h2 className="mb-4 text-center">Validation Form</h2>
        <form onSubmit={handleSubmit(singup)}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter your name"
              {...register("username", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Please enter at least 2 characters",
                },
              })}
            />
            <p className="text-danger">{errors?.username?.message}</p>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
            />
            <p className="text-danger">{errors?.email?.message}</p>
          </div>

          <div className="mb-3">
            <label htmlFor="age" className="form-label">
              Age
            </label>
            <input
              type="number"
              className="form-control"
              id="age"
              placeholder="Enter your age"
              {...register("age", {
                required: "Age is required",
                min: {
                  value: 18,
                  message: "Age must be at least 18",
                },
              })}
            />
            <p className="text-danger">{errors?.age?.message}</p>
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              className="form-control"
              id="message"
              rows="3"
              placeholder="Write your message"
              {...register("message", {
                required: "Message is required",
                minLength: {
                  value: 5,
                  message: "Message must be at least 5 characters",
                },
              })}
            ></textarea>
            <p className="text-danger">{errors?.message?.message}</p>
          </div>

          <div className="mb-3">
            <label className="form-label">Gender</label>
            <br />
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="male"
                value="male"
                {...register("gender", { required: "Gender is required" })}
              />
              <label className="form-check-label" htmlFor="male">
                Male
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="female"
                value="female"
                {...register("gender", { required: "Gender is required" })}
              />
              <label className="form-check-label" htmlFor="female">
                Female
              </label>
            </div>
            <p className="text-danger">{errors?.gender?.message}</p>
          </div>

          <div className="mb-3">
            <label htmlFor="city" className="form-label">
              Select City
            </label>
            <select
              className="form-select"
              id="city"
              {...register("city", { required: "City is required" })}
            >
              <option value="">Choose City...</option>
              <option value="ahmedabad">Ahmedabad</option>
              <option value="surat">Surat</option>
              <option value="gandhinagar">Gandhinagar</option>
              <option value="maninagar">Maninagar</option>
            </select>
            <p className="text-danger">{errors?.city?.message}</p>
          </div>

          <button type="submit" className="btn btn-success">
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default ValidationForm;
