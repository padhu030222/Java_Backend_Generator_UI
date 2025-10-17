// import { useState } from "react";

// function App() {
//   const [form, setForm] = useState({
//     architecture: "monolith",
//     projectName: "",
//     group: "",
//     artifact: "",
//     name: "",
//     packageName: "",
//     savePath: "",
//     dbName: "",
//     dbUser: "",
//     dbPassword: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   console.log("Form Submitted:", form);
//   //   alert("Form submitted! (Check console for details)");
//   // };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:8080/generate-backend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form)
//       });
//       const data = await res.json();
//       if (data.success) {
//         alert("Project generated successfully at: " + data.generatedPath);
//       } else {
//         alert("Failed: " + data.message);
//       }
//     } catch (err) {
//       alert("There was an error generating the project!");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
//       <div className="bg-white shadow-lg rounded-xl w-full max-w-2xl p-8">
//         <h1 className="text-2xl font-bold mb-6 text-center">Java Backend Automation</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block font-medium mb-1">Architecture</label>
//             <select
//               name="architecture"
//               value={form.architecture}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-2"
//             >
//               <option value="monolith">Monolith</option>
//               <option value="microservice">Microservice</option>
//               <option value="event-driven">Event Driven</option>
//             </select>
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Project Name</label>
//             <input
//               type="text"
//               name="projectName"
//               value={form.projectName}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-2"
//               placeholder="UserService"
//               required
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="block font-medium mb-1">Group</label>
//               <input
//                 type="text"
//                 name="group"
//                 value={form.group}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg p-2"
//                 placeholder="com.demo"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block font-medium mb-1">Artifact</label>
//               <input
//                 type="text"
//                 name="artifact"
//                 value={form.artifact}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg p-2"
//                 placeholder="backend"
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-2"
//               placeholder="MyApp"
//               required
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Package Name</label>
//             <input
//               type="text"
//               name="packageName"
//               value={form.packageName}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-2"
//               placeholder="com.demo.backend"
//               required
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Save Path</label>
//             <input
//               type="text"
//               name="savePath"
//               value={form.savePath}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-2"
//               placeholder="/user/projects/"
//               required
//             />
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div>
//               <label className="block font-medium mb-1">DB Name</label>
//               <input
//                 type="text"
//                 name="dbName"
//                 value={form.dbName}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg p-2"
//                 placeholder="mydb"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block font-medium mb-1">DB User</label>
//               <input
//                 type="text"
//                 name="dbUser"
//                 value={form.dbUser}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg p-2"
//                 placeholder="root"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block font-medium mb-1">DB Password</label>
//               <input
//                 type="password"
//                 name="dbPassword"
//                 value={form.dbPassword}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg p-2"
//                 placeholder="password"
//                 required
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700"
//           >
//             Proceed
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import { Code, Database, Package, FolderOpen, Lock, User, FileCode, Layers } from "lucide-react";

function App() {

  const [form, setForm] = useState({
    architecture: "monolith",
    projectName: "",
    group: "",
    artifact: "",
    name: "",
    packageName: "",
    savePath: "",
    dbName: "",
    dbUser: "",
    dbPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // const handleSubmit = async () => {
  //   console.log(form)
  //   try {
  //     const res = await fetch("http://localhost:9000/api/generate-backend", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(form)
  //     });
  //     const data = await res.json();
  //     console.log(data)
  //     if (data.success) {
  //       alert("Project generated successfully at: " + data.generatedPath);
  //     } else {
  //       alert("Failed: " + data.message);
  //     }
  //   } catch (err) {
  //     alert("There was an error generating the project!");
  //   }
  // };

//   const handleSubmit = async () => {
//     const formData = {
//         architecture: form.architecture,
//         projectName: form.projectName,
//         group: form.group,
//         artifact: form.artifact,
//         packageName: form.packageName,
//         dbName: form.dbName,
//         dbUser: form.dbUser,
//         dbPassword: form.dbPassword,
//         name: form.name,
//         savePath: form.savePath || "C:/temp" // Provide default path
//     };
    
//     console.log("Sending data:", formData);
    
//     try {
//       // const res = await fetch("http://localhost:9000/api/generate-backend", {
//         const res = await fetch("https://java-backend-generator-backend.onrender.com/api/generate-backend", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData)
//       });
      
//       const data = await res.json();
//       console.log("Response:", data);
      
//       if (data.success) {
//         alert("Project generated successfully at: " + data.generatedPath);
//       } else {
//         alert("Failed: " + data.message);
//       }
//     } catch (err) {
//       console.error("Error:", err);
//       alert("Error generating project: " + err.message);
//     }
// };

const handleSubmit = async () => {
  const formData = {
    architecture: form.architecture,
    projectName: form.projectName,
    group: form.group,
    artifact: form.artifact,
    packageName: form.packageName,
    dbName: form.dbName,
    dbUser: form.dbUser,
    dbPassword: form.dbPassword,
    name: form.name,
    savePath: form.savePath || "C:/temp" // only used locally
  };

  console.log("Sending data:", formData);

  try {
    const res = await fetch(
      "https://java-backend-generator-backend.onrender.com/api/generate-backend",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      }
    );

    // Handle ZIP as Blob
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${form.projectName}.zip`; // use project name as filename
    a.click();
    window.URL.revokeObjectURL(url);

    alert("Project downloaded successfully!");

  } catch (err) {
    console.error("Error:", err);
    alert("Error generating project: " + err.message);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="relative w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg shadow-purple-500/50">
            <Code className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Backend Automation Studio
          </h1>
          <p className="text-purple-200">Generate production-ready Java backends in seconds</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-purple-100">
          <div className="space-y-6">
            
            {/* Architecture Selection */}
            <div className="relative">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <Layers className="w-4 h-4 mr-2 text-purple-600" />
                Architecture Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "monolith", label: "Monolith", desc: "Single unified application" },
                  { value: "microservice", label: "Microservice", desc: "Distributed services" },
                  { value: "event-driven", label: "Event Driven", desc: "Async messaging" }
                ].map((arch) => (
                  <label
                    key={arch.value}
                    className={`relative flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      form.architecture === arch.value
                        ? "border-purple-500 bg-purple-50 shadow-md"
                        : "border-gray-200 hover:border-purple-300 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="architecture"
                      value={arch.value}
                      checked={form.architecture === arch.value}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="font-semibold text-sm text-gray-800">{arch.label}</span>
                    <span className="text-xs text-gray-500 mt-1">{arch.desc}</span>
                    {form.architecture === arch.value && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Project Configuration */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <Package className="w-5 h-5 mr-2 text-purple-600" />
                Project Configuration
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  icon={<FileCode className="w-4 h-4" />}
                  label="Project Name"
                  name="projectName"
                  value={form.projectName}
                  onChange={handleChange}
                  placeholder="UserService"
                />
                <InputField
                  icon={<FileCode className="w-4 h-4" />}
                  label="Application Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="MyApp"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  icon={<Package className="w-4 h-4" />}
                  label="Group ID"
                  name="group"
                  value={form.group}
                  onChange={handleChange}
                  placeholder="com.demo"
                />
                <InputField
                  icon={<Package className="w-4 h-4" />}
                  label="Artifact ID"
                  name="artifact"
                  value={form.artifact}
                  onChange={handleChange}
                  placeholder="backend"
                />
              </div>

              <InputField
                icon={<Code className="w-4 h-4" />}
                label="Package Name"
                name="packageName"
                value={form.packageName}
                onChange={handleChange}
                placeholder="com.demo.backend"
              />

              <InputField
                icon={<FolderOpen className="w-4 h-4" />}
                label="Save Path"
                name="savePath"
                value={form.savePath}
                onChange={handleChange}
                placeholder="/user/projects/"
              />
            </div>

            {/* Database Configuration */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <Database className="w-5 h-5 mr-2 text-purple-600" />
                Database Configuration
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField
                  icon={<Database className="w-4 h-4" />}
                  label="Database Name"
                  name="dbName"
                  value={form.dbName}
                  onChange={handleChange}
                  placeholder="mydb"
                />
                <InputField
                  icon={<User className="w-4 h-4" />}
                  label="DB Username"
                  name="dbUser"
                  value={form.dbUser}
                  onChange={handleChange}
                  placeholder="root"
                />
                <InputField
                  icon={<Lock className="w-4 h-4" />}
                  label="DB Password"
                  name="dbPassword"
                  type="password"
                  value={form.dbPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Code className="w-5 h-5" />
              <span>Generate Backend Project</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-purple-200 text-sm">
          Powered by Spring Boot • Automated scaffolding • Production ready
        </div>
      </div>
    </div>
  );
}

function InputField({ icon, label, name, type = "text", value, onChange, placeholder }) {
  return (
    <div>
      <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
        <span className="text-purple-600 mr-2">{icon}</span>
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none bg-white"
      />
    </div>
  );
}

export default App;