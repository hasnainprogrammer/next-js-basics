"use client";

function AddNewUser() {
  return (
    <div>
      <button
        onClick={() => alert("new user added.")}
        className="bg-blue-500 p-2 rounded text-white cursor-pointer"
      >
        Add new user
      </button>
    </div>
  );
}

export default AddNewUser;
