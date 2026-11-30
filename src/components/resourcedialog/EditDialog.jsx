import "./ResourceDialog.css";
import React, { useState } from "react";
import { API_URL } from "../../api";

    const EditDialog = (props) => {
    const [inputs, setInputs] = useState({
        name: props.name,
        category: props.category,
        description: props.description,
        skill_level: props.skill_level,
        link: props.link,
        prev_img: props.main_image,
    });

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs((values) => ({ ...values, [name]: value }));
    };

    const handleImageChange = (event) => {
        const name = event.target.name;
        const value = event.target.files[0];
        setInputs((values) => ({ ...values, [name]: value }));
    };

    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        const response = await fetch(`${API_URL}/api/resources/${props._id}`, {
        method: "PUT",
        body: formData,
        });

        if (response.status === 200) {
        setResult("Resource updated");
        event.target.reset(); 
        props.editResource(await response.json());
        props.closeDialog();
        } else {
        console.log("Error editing resource", response);
        setResult(response.message);
        }
    };

    return (
    <div id="edit-dialog" className="dialog-backdrop" onClick={props.closeDialog}>
            <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
                <div className="w3-container">
                <button
        type="button"
        className="dialog-close"
        onClick={props.closeDialog}
        aria-label="Close"
    >
        &times;
    </button>
            <form id="edit-property-form" onSubmit={onSubmit}>
                <p>
                <label htmlFor="name "> Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={inputs.name || ""}
                    onChange={handleChange}
                    required
                />
                </p>
                <p> 
                 <label htmlFor="category">Type</label>
                        <select id="category" name="category" value={inputs.category} onChange={handleChange}>
                        <option value="">Choose...</option>
                    <option value="video">Video</option>
                    <option value="shopping">Shopping</option>
                </select>
                </p>
                <p>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    name="description"
                    value={inputs.description || ""}
                    onChange={handleChange}
                    minLength={10}
                    required
                />
                </p>
                <p>
                <label htmlFor="skill_level">Skill Level:</label>
                <input
                    type="text"
                    id="skill_level"
                    name="skill_level"
                    value={inputs.skill_level || ""}
                    onChange={handleChange}
                    required
                />
                </p>
                <p>
                <label htmlFor="link">Link:</label>
                <input
                    type="url"
                    id="link"
                    name="link"
                    value={inputs.link || ""}
                    onChange={handleChange}
                    required
                />
                </p>

                <section className="columns">
                <p id="img-prev-section">
                    <img
                    id="img-prev"
                    src={
                        inputs.img != null
                        ? URL.createObjectURL(inputs.img)
                        : inputs.prev_img != null
                        ? `http://localhost:3001/${inputs.prev_img}`
                        : ""
                    }
                    alt=""
                    />
                </p>
                <p id="img-upload">
                    <label htmlFor="img">Upload Image:</label>
                    <input
                    type="file"
                    id="img"
                    name="img"
                    onChange={handleImageChange}
                    accept="image/*"
                    />
                </p>
                </section>
                <p>
                <button type="submit">Submit</button>
                </p>
                <p>{result}</p>
            </form>
            </div>
        </div>
        </div>
    );
    };

    export default EditDialog;