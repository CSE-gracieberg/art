import "./ResourceDialog.css";
import { useState } from "react";
import { API_URL } from "../../api";

const DeleteDialog = (props) => {
  const [result, setResult] = useState("");

  const deleteResource = async () => {
    setResult("Deleting....");

    try {
      const response = await fetch(`${API_URL}/api/resources/${props._id}`, {
        method: "DELETE",
      });

      if (response.status === 200) {
        props.hideResource();
        props.closeDialog();
      } else {
        const data = await response.json();
        setResult(data.message || "Error deleting resource");
      }
    } catch (err) {
      console.log("Error deleting resource", err);
      setResult("Could not reach the server. Please try again.");
    }
  };

  return (
    <div id="delete-dialog" className="dialog-backdrop" onClick={props.closeDialog}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="dialog-close"
          onClick={props.closeDialog}
          aria-label="Close"
        >
          &times;
        </button>

        <div id="delete-content">
          <h3>Are you sure you want to delete {props.name}?</h3>
          <section>
            <button onClick={deleteResource}>Yes</button>
            <button onClick={props.closeDialog}>No</button>
          </section>
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;