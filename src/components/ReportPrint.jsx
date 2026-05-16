import React from "react";

const ReportPrint = ({
  patient,
  reportName,
  reportData,
  settings,
}) => {

  return (

    <div
      id="reportPrint"
      style={{
        width: "800px",
        margin: "auto",
        background: "white",
        padding: "30px",
        color: "#000",
        fontFamily: "Arial",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          borderBottom: "3px solid #2563eb",
          paddingBottom: "15px",
          marginBottom: "20px",
        }}
      >

        <h1
          style={{
            color: "#2563eb",
            margin: 0,
          }}
        >
          {settings.lab_name}
        </h1>

        <p>{settings.address}</p>

        <p>
          Phone: {settings.phone}
        </p>

        <p>
          Email: {settings.email}
        </p>

      </div>

      {/* PATIENT DETAILS */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px",
        }}
      >

        <div>
          <p>
            <strong>Patient:</strong>{" "}
            {patient.patient_name}
          </p>

          <p>
            <strong>Age:</strong>{" "}
            {patient.age}
          </p>

          <p>
            <strong>Gender:</strong>{" "}
            {patient.gender}
          </p>
        </div>

        <div>
          <p>
            <strong>Report:</strong>{" "}
            {reportName}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {new Date().toLocaleDateString()}
          </p>
        </div>

      </div>

      {/* REPORT TABLE */}

      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        {reportName}
      </h2>

      <table
        style={{
          width: "100%",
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

            <th
              style={{
                padding: "12px",
                border: "1px solid #ddd",
              }}
            >
              Investigation
            </th>

            <th
              style={{
                padding: "12px",
                border: "1px solid #ddd",
              }}
            >
              Result
            </th>

            <th
              style={{
                padding: "12px",
                border: "1px solid #ddd",
              }}
            >
              Reference Range
            </th>

            <th
              style={{
                padding: "12px",
                border: "1px solid #ddd",
              }}
            >
              Unit
            </th>

          </tr>

        </thead>

        <tbody>

          {reportData.map((item, index) => (

            <tr key={index}>

              <td
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                }}
              >
                {item.parameter}
              </td>

              <td
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                }}
              >
                {item.result}
              </td>

              <td
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                }}
              >
                {item.range}
              </td>

              <td
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                }}
              >
                {item.unit}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {/* FOOTER */}

      <div
        style={{
          marginTop: "50px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >

        <div>
          <p>
            Technician Signature
          </p>
        </div>

        <div>
          <p>
            {settings.doctor_name}
          </p>

          <p>Pathologist</p>
        </div>

      </div>

      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          borderTop: "1px solid #ddd",
          paddingTop: "10px",
        }}
      >

        {settings.footer_text}

      </div>

    </div>
  );
};

export default ReportPrint;