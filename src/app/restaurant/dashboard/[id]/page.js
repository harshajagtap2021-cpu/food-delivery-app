"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EditFoodItem = ({ params }) => {
  const router = useRouter();
  const foodId = params.id;

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    path: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFoodItem();
  }, []);

  const loadFoodItem = async () => {
    try {
      let res = await fetch(
        `http://localhost:3000/api/restaurant/foods/edit/${foodId}`
      );

      let data = await res.json();
      console.log("API Response:", data);

      if (data.success && data.result) {
        setFormData({
          name: data.result.name || "",
          price: data.result.price || "",
          path: data.result.path || "",
          description: data.result.description || "",
        });
      } else {
        alert("Food item not found!");
      }
    } catch (error) {
      console.log("Error loading food item:", error);
    }

    setLoading(false);
  };

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: false }));
  };


  const handleEditFoodItem = async () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = true;
    if (!formData.price.toString().trim()) newErrors.price = true;
    if (!formData.path.trim()) newErrors.path = true;
    if (!formData.description.trim()) newErrors.description = true;

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // CALL UPDATE API
    const response = await fetch(
      `http://localhost:3000/api/restaurant/foods/edit/${foodId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (data.success) {
      alert("Food item updated successfully!");
      router.push("/restaurant/dashboard");
    } else {
      alert("Failed to update: " + data.message);
    }
  };
  return (
    <div className="container">
      <h1>Edit Food Item</h1>

      {[
        { name: "name", label: "Enter food name" },
        { name: "price", label: "Enter price" },
        { name: "path", label: "Enter image path" },
        { name: "description", label: "Enter description" },
      ].map(({ name, label }) => (
        <div className="input-wrapper" key={name}>
          <input
            type="text"
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={label}
            className={`input-field ${errors[name] ? "input-error" : ""}`}
          />
        </div>
      ))}

      <button onClick={handleEditFoodItem}>Update Food Item</button><br></br>
      <button onClick={() => router.push("/restaurant/dashboard")}>
        Back To Food Item List
      </button>
    </div>
  );
};

export default EditFoodItem;
