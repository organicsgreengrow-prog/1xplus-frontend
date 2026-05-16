import { useState, useEffect } from "react";
import cbcTemplate from "./templates/cbcTemplate";
import reportList from "./templates/reportList";
import lftTemplate from "./templates/lftTemplate";
import kftTemplate from "./templates/kftTemplate";
import lipidTemplate from "./templates/lipidTemplate";
import thyroidTemplate from "./templates/thyroidTemplate";
import hba1cTemplate from "./templates/hba1cTemplate";
import urineRoutineTemplate from "./templates/urineRoutineTemplate";
import dengueTemplate from "./templates/dengueTemplate";
import widalTemplate from "./templates/widalTemplate";
import jsPDF from "jspdf";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

import html2canvas from "html2canvas";

import ReportPrint from "./components/ReportPrint";


function App() {
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [testName, setTestName] = useState("");
  const [amount, setAmount] = useState("");
  const [patients, setPatients] = useState([]);

  const [testNameMaster, setTestNameMaster] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [tests, setTests] = useState([]);
  const [templateTestName, setTemplateTestName] =
      useState("");

  const [parameterName, setParameterName] =
      useState("");

  const [referenceRange, setReferenceRange] =
      useState("");

  const [reportTemplates, setReportTemplates] =
      useState([]);

  const [reportPatient, setReportPatient] =
      useState("");

  const [reportTest, setReportTest] =
      useState("");

  const [selectedReport, setSelectedReport] =
      useState("CBC");

  const getCurrentTemplate = () => {

  switch (selectedReport) {

    case "CBC":
      return cbcTemplate;

    case "LFT":
      return lftTemplate;

    case "KFT":
      return kftTemplate;

    case "Lipid Profile":
      return lipidTemplate;

    case "Thyroid Profile":
      return thyroidTemplate;

    case "HbA1c":
      return hba1cTemplate;

    case "Urine Routine":
      return urineRoutineTemplate;

    case "Dengue":
      return dengueTemplate;

    case "Widal":
      return widalTemplate;

    default:
      return [];
  }
};

const [reportData, setReportData] =
      useState([]);

const [selectedPatientData,
      setSelectedPatientData] =
      useState(null);

const [settingsData,
      setSettingsData] =
      useState({});

const [labName, setLabName] =
      useState("");

const [labAddress, setLabAddress] =
      useState("");

const [labPhone, setLabPhone] =
      useState("");

const [labEmail, setLabEmail] =
      useState("");

const [footerText, setFooterText] =
      useState("");

const [doctorName, setDoctorName] =
      useState("");

  const [filteredTemplates, setFilteredTemplates] =
      useState([]);

  const [reportResults, setReportResults] =
      useState({});
  
  const [cbcResults, setCbcResults] =
      useState({});
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedTest, setSelectedTest] = useState("");
  const [selectedTestPrice, setSelectedTestPrice] =
      useState(0); 

  const [paymentMode, setPaymentMode] = useState("");
  const [showBill, setShowBill] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const [loggedIn, setLoggedIn] = useState(false);

  const gstAmount = (Number(amount || 0) * 18) / 100;

  // FETCH PATIENTS
  const fetchPatients = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/patients"
      );

      const data = await response.json();

      setPatients(data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH TESTS
  const fetchTests = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tests"
      );

      const data = await response.json();

      setTests(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPatients();
    fetchTests();
    fetchReportTemplates();
    fetch("http://localhost:5000/api/settings")
  .then((res) => res.json())
  .then((data) => {

    setSettingsData(data);


    setLabName(data.lab_name || "");

    setLabAddress(data.address || "");

    setLabPhone(data.phone || "");

    setLabEmail(data.email || "");

    setFooterText(data.footer_text || "");

    setDoctorName(data.doctor_name || "");
  });
  }, []);


  // FETCH REPORT TEMPLATES
const fetchReportTemplates = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/reports"
    );

    const data = await response.json();

    setReportTemplates(data);

  } catch (error) {
    console.log(error);
  }
};

  // SAVE PATIENT
  const savePatient = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/patients/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            patient_name: patientName,
            age,
            gender,
            phone,
            test_name: testName,
            amount,
          }),
        }
      );

      const data = await response.json();

      alert(data.message);

      fetchPatients();
    } catch (error) {
      console.log(error);
      alert("Error Saving Patient");
    }
  };


const handleTestChange = (testId) => {
  setSelectedTest(testId);

  const selected = tests.find(
    (test) => test.id == testId
  );

  if (selected) {
    setSelectedTestPrice(selected.price);
  }
};


const createBill = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/bills/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patient_id: selectedPatient,
          test_id: selectedTest,
          amount: selectedTestPrice,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    setShowBill(true);

  } catch (error) {
    console.log(error);
    alert("Error Creating Bill");
  }
};

const handleReportTestChange = (testName) => {

  setReportTest(testName);

  const filtered = reportTemplates.filter(
    (template) =>
      template.test_name
        .toLowerCase()
        .trim() ===
      testName
        .toLowerCase()
        .trim()
  );

  console.log("Filtered Templates:", filtered);

  setFilteredTemplates(filtered);
};

const handleResultChange = (
  parameter,
  value
) => {
  setReportResults({
    ...reportResults,
    [parameter]: value,
  });
};

const handleCBCChange = (
  parameter,
  value
) => {

  setCbcResults({
    ...cbcResults,
    [parameter]: value,
  });
};

const generatePatientReport = async () => {

  if (
    !reportPatient ||
    !reportTest ||
    filteredTemplates.length === 0
  ) {
    alert(
      "Please select valid patient and test"
    );

    return;
  }

  const finalReports = filteredTemplates.map(
    (template) => ({
      patient_id: Number(reportPatient),

      test_name: String(
        template.test_name
      ),

      parameter_name: String(
        template.parameter_name
      ),

      result_value: String(
        reportResults[
          template.parameter_name
        ] || ""
      ),

      reference_range: String(
        template.reference_range
      ),
    })
  );

  console.log(
    "Sending Reports:",
    finalReports
  );

  try {

    const response = await fetch(
      "http://127.0.0.1:5000/api/patient-reports/save",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(finalReports),
      }
    );

    const data = await response.json();

    console.log(data);

    alert(data.message);

  } catch (error) {

    console.log(error);

    alert("Error Generating Report");
  }
};

// SAVE REPORT TEMPLATE
const saveReportTemplate = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/reports/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          test_name: templateTestName,
          parameter_name: parameterName,
          reference_range: referenceRange,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);

    fetchReportTemplates();

  } catch (error) {
    console.log(error);
    alert("Error Saving Template");
  }
};

  // SAVE TEST
  const saveTest = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tests/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            test_name: testNameMaster,
            category,
            price,
          }),
        }
      );

      const data = await response.json();

      alert(data.message);

      fetchTests();
    } catch (error) {
      console.log(error);
      alert("Error Saving Test");
    }
  };

const saveSettings = async () => {

  const response = await fetch(
    "http://localhost:5000/api/settings",
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        lab_name: labName,
        address: labAddress,
        phone: labPhone,
        email: labEmail,
        footer_text: footerText,
        doctor_name: doctorName,
      }),
    }
  );

  const data = await response.json();

  alert(data.message);
};

const handleReportChange = (
  parameter,
  value,
  item
) => {

  setReportData((prev) => {

    const filtered =
      prev.filter(
        (p) =>
          p.parameter !== parameter
      );

    return [

      ...filtered,

      {
        parameter,
        result: value,
        range: item.range,
        unit: item.unit,
      },
    ];
  });
};

const generatePDF = async () => {

  const element =
    document.getElementById(
      "reportPrint"
    );

  const canvas =
    await html2canvas(element);

  const data =
    canvas.toDataURL("image/png");

  const pdf =
    new jsPDF("p", "mm", "a4");

  const imgWidth = 210;

  const pageHeight = 295;

  const imgHeight =
    (canvas.height * imgWidth) /
    canvas.width;

  pdf.addImage(
    data,
    "PNG",
    0,
    0,
    imgWidth,
    imgHeight
  );

  pdf.save(
    `${selectedReport}.pdf`
  );
};

const sendWhatsAppReport = () => {

  if (!selectedPatientData) {

    alert("Select Patient");

    return;
  }

  const phone =
    selectedPatientData.phone;

  const message =
    `Hello ${selectedPatientData.patient_name},

Your ${selectedReport} report is ready.

Thank you
${labName}`;

  const url =
    `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};



  // LOGIN SCREEN
  if (!loggedIn) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f5f7fb",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            width: "350px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              marginBottom: "30px",
              color: "#2563eb",
            }}
          >
            Aryan Labs
          </h1>

          <input
            type="text"
            placeholder="Username"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

          <button
            onClick={() => setLoggedIn(true)}
            style={{
              width: "100%",
              padding: "12px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial",
        background: "#f4f7fc",
      }}
    >
      {/* Sidebar */}
      <Sidebar
  activeMenu={activeMenu}
  setActiveMenu={setActiveMenu}
/>

      {/* Main */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Pathology Dashboard</h1>


        {/* DASHBOARD */}
        {activeMenu === "dashboard" ? (
          <Dashboard />
        ) : null}

        {/* PATIENTS */}
        {activeMenu === "patients" && (
          <>
            <div
              style={{
                marginTop: "30px",
                background: "white",
                padding: "30px",
                borderRadius: "12px",
              }}
            >
              <h2>Add Patient</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginTop: "20px",
                }}
              >
                <input
                  type="text"
                  placeholder="Patient Name"
                  value={patientName}
                  onChange={(e) =>
                    setPatientName(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="number"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="text"
                  placeholder="Gender"
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="text"
                  placeholder="Test Name"
                  value={testName}
                  onChange={(e) =>
                    setTestName(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="number"
                  placeholder="Amount"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <button
                onClick={savePatient}
                style={{
                  marginTop: "20px",
                  padding: "12px 25px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Save Patient
              </button>
            </div>

            {/* TABLE */}
            <div
              style={{
                marginTop: "30px",
                background: "white",
                padding: "20px",
                borderRadius: "12px",
              }}
            >
              <h2>Patient Records</h2>

              <table
                style={{
                  width: "100%",
                  marginTop: "20px",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#2563eb",
                      color: "white",
                    }}
                  >
                    <th style={{ padding: "12px" }}>
                      Name
                    </th>
                    <th style={{ padding: "12px" }}>
                      Age
                    </th>
                    <th style={{ padding: "12px" }}>
                      Gender
                    </th>
                    <th style={{ padding: "12px" }}>
                      Phone
                    </th>
                    <th style={{ padding: "12px" }}>
                      Test
                    </th>
                    <th style={{ padding: "12px" }}>
                      Amount
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id}>
                      <td style={{ padding: "10px" }}>
                        {patient.patient_name}
                      </td>

                      <td style={{ padding: "10px" }}>
                        {patient.age}
                      </td>

                      <td style={{ padding: "10px" }}>
                        {patient.gender}
                      </td>

                      <td style={{ padding: "10px" }}>
                        {patient.phone}
                      </td>

                      <td style={{ padding: "10px" }}>
                        {patient.test_name}
                      </td>

                      <td style={{ padding: "10px" }}>
                        ₹{patient.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}


        {/* BILLING */}
{activeMenu === "billing" && (
  <>
    <div
      style={{
        marginTop: "30px",
        background: "white",
        padding: "30px",
        borderRadius: "12px",
      }}
    >
      <h2>Create Bill</h2>

      {/* SELECT PATIENT */}
      <select
        value={selectedPatient}
        onChange={(e) =>
          setSelectedPatient(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      >
        <option value="">
          Select Patient
        </option>

        {patients.map((patient) => (
          <option
            key={patient.id}
            value={patient.id}
          >
            {patient.patient_name}
          </option>
        ))}
      </select>

      {/* SELECT TEST */}
      <select
        value={selectedTest}
        onChange={(e) =>
          handleTestChange(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      >
        <option value="">
          Select Test
        </option>

        {tests.map((test) => (
          <option
            key={test.id}
            value={test.id}
          >
            {test.test_name}
          </option>
        ))}
      </select>

      {/* BILL SUMMARY */}
      <div
        style={{
          marginTop: "20px",
          background: "#f4f7fc",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h3>Bill Summary</h3>

        <p>
          Test Amount: ₹{selectedTestPrice}
        </p>

        <p>
          GST (18%): ₹
          {(selectedTestPrice * 18) / 100}
        </p>

        <h2>
          Total: ₹
          {Number(selectedTestPrice) +
            (selectedTestPrice * 18) / 100}
        </h2>
      </div>

      <button
        onClick={createBill}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Generate Bill
      </button>

      {showBill && (
        <div
          style={{
            marginTop: "30px",
            padding: "30px",
            background: "white",
            borderRadius: "12px",
            border: "2px solid #2563eb",
          }}
        >
          <h1 style={{ color: "#2563eb" }}>
            Aryan Labs Invoice
          </h1>

          <hr style={{ margin: "20px 0" }} />

          <p>
            <strong>Patient ID:</strong>{" "}
            {selectedPatient}
          </p>

          <p>
            <strong>Test ID:</strong>{" "}
            {selectedTest}
          </p>

          <p>
            <strong>Amount:</strong> ₹
            {selectedTestPrice}
          </p>

          <h2>
            Total: ₹
            {Number(selectedTestPrice) +
              (selectedTestPrice * 18) / 100}
          </h2>

          <button
            onClick={() => window.print()}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Print Invoice
          </button>
        </div>
      )}
    </div>
  </>
)}

{/* REPORTS */}
{activeMenu === "reports" && (
  <>

  <div
  style={{
    marginBottom: "30px",
  }}
>
  <h2>Select Report</h2>

  <select
    value={selectedReport}
    onChange={(e) =>
      setSelectedReport(e.target.value)
    }
    style={{
      width: "100%",
      padding: "14px",
      marginTop: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "16px",
    }}
  >
    {reportList.map((report, index) => (
      <option key={index} value={report}>
        {report}
      </option>
    ))}
  </select>
</div>
    <div
      style={{
        marginTop: "30px",
        background: "white",
        padding: "30px",
        borderRadius: "12px",
      }}
    >


      <h2>
        {selectedReport}
        </h2>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <th style={{ padding: "12px" }}>
              Investigation
            </th>

            <th style={{ padding: "12px" }}>
              Result
            </th>

            <th style={{ padding: "12px" }}>
              Reference Range
            </th>

            <th style={{ padding: "12px" }}>
              Unit
            </th>
          </tr>
        </thead>

        <tbody>
          {getCurrentTemplate().map((item, index) => (
            <tr key={index}>
              <td style={{ padding: "12px" }}>
                {item.parameter}
              </td>

              <td style={{ padding: "12px" }}>
                <input
                  type="text"
                  placeholder="Enter Result"
                  onChange={(e) =>
                    handleReportChange(
                      item.parameter,
                      e.target.value,
                      item
                    )
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </td>

              <td style={{ padding: "12px" }}>
                {item.range}
              </td>

              <td style={{ padding: "12px" }}>
                {item.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={generatePDF}
        style={{
          marginTop: "30px",
          padding: "12px 25px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Download PDF Report
      </button>

      <button
  onClick={sendWhatsAppReport}
  style={{
    marginTop: "15px",
    marginLeft: "15px",
    padding: "12px 25px",
    background: "#25D366",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Send on WhatsApp
</button>

      <div
  style={{
    position: "absolute",
    left: "-9999px",
  }}
>
  <ReportPrint
    patient={selectedPatientData || {}}
    reportName={selectedReport}
    reportData={reportData}
    settings={settingsData}
  />
</div>

      </div>

      </>
      )}



        {/* TEST MASTER */}
        {activeMenu === "tests" && (
          <>
            <div
              style={{
                marginTop: "30px",
                background: "white",
                padding: "30px",
                borderRadius: "12px",
              }}
            >
              <h2>Test Master</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "20px",
                  marginTop: "20px",
                }}
              >
                <input
                  type="text"
                  placeholder="Test Name"
                  value={testNameMaster}
                  onChange={(e) =>
                    setTestNameMaster(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="text"
                  placeholder="Category"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />

                <input
                  type="number"
                  placeholder="Price"
                  value={price}
                  onChange={(e) =>
                    setPrice(e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <button
                onClick={saveTest}
                style={{
                  marginTop: "20px",
                  padding: "12px 25px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Save Test
              </button>

              <table
                style={{
                  width: "100%",
                  marginTop: "30px",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#2563eb",
                      color: "white",
                    }}
                  >
                    <th style={{ padding: "12px" }}>
                      Test Name
                    </th>

                    <th style={{ padding: "12px" }}>
                      Category
                    </th>

                    <th style={{ padding: "12px" }}>
                      Price
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {tests.map((test) => (
                    <tr key={test.id}>
                      <td style={{ padding: "10px" }}>
                        {test.test_name}
                      </td>

                      <td style={{ padding: "10px" }}>
                        {test.category}
                      </td>

                      <td style={{ padding: "10px" }}>
                        ₹{test.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* SETTINGS */}
{activeMenu === "settings" && (
  <>

  <div
    style={{
      marginTop: "30px",
      background: "white",
      padding: "30px",
      borderRadius: "12px",
    }}
  >
    <h2>Lab Settings</h2>

    <input
      type="text"
      placeholder="Lab Name"
      value={labName}
      onChange={(e) =>
        setLabName(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />

    <input
      type="text"
      placeholder="Address"
      value={labAddress}
      onChange={(e) =>
        setLabAddress(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />

    <input
      type="text"
      placeholder="Phone"
      value={labPhone}
      onChange={(e) =>
        setLabPhone(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />

    <input
      type="text"
      placeholder="Email"
      value={labEmail}
      onChange={(e) =>
        setLabEmail(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />

    <input
      type="text"
      placeholder="Doctor Name"
      value={doctorName}
      onChange={(e) =>
        setDoctorName(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />

    <textarea
      placeholder="Footer Text"
      value={footerText}
      onChange={(e) =>
        setFooterText(e.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "15px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        height: "100px",
      }}
    />

    <button
      onClick={saveSettings}
      style={{
        marginTop: "20px",
        padding: "12px 25px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Save Settings
    </button>
  </div>
</>
)}
      </div>
    </div>
  );
}

export default App;