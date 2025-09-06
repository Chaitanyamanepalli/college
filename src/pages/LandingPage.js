
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
	const navigate = useNavigate();
	return (
		<div style={{
			minHeight: "100vh",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			background: "linear-gradient(135deg, #2563eb 0%, #1e293b 100%)",
			color: "white"
		}}>
			<h1 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>SRKR College Placement Portal</h1>
			<p style={{ fontSize: 20, marginBottom: 40, maxWidth: 500, textAlign: "center" }}>
				Welcome to the official placement portal for SRKR CSE Department. Login as a user or admin to continue.
			</p>
			<div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
				<button
					style={{
						padding: "14px 36px",
						fontSize: 18,
						borderRadius: 10,
						border: "none",
						background: "#fff",
						color: "#2563eb",
						fontWeight: 700,
						cursor: "pointer",
						boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
					}}
					onClick={() => navigate("/user-login")}
				>
					User Login
				</button>
				<button
					style={{
						padding: "10px 36px",
						fontSize: 16,
						borderRadius: 10,
						border: "1px solid #fff",
						background: "transparent",
						color: "#fff",
						fontWeight: 500,
						cursor: "pointer"
					}}
					onClick={() => navigate("/user-register")}
				>
					User Register
				</button>
			</div>
		</div>
	);
}
