// hooks/useToast.tsx
"use client";

import { Slide, SlideProps, Snackbar } from "@mui/material";
import { useState, useCallback } from "react";

export type ToastType = "success" | "error";

export function useToast() {
	const [toast, setToast] = useState<{
		open: boolean;
		message: string;
		type: ToastType;
	}>({ open: false, message: "", type: "success" });

	const showToast = useCallback((type: ToastType, message: string) => {
		setToast({ open: true, message, type });
	}, []);

	const closeToast = useCallback(() => {
		setToast((prev) => ({ ...prev, open: false }));
	}, []);

	const ToastContainer = () => (
		<Snackbar
			open={toast.open}
			onClose={closeToast}
			autoHideDuration={2500}
			anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
			slots={{
				transition: (props: SlideProps) => (
					<Slide {...props} direction="up" />
				),
			}}
			message={
				<p
					className="para-3 text-white font-weight-400"
					style={{ textAlign: "center", width: "100%" }}
				>
					{toast.message}
				</p>
			}
			sx={{
				bottom: "50px !important",
				"& > .MuiPaper-root": {
					boxShadow: "0px 5px 8px -4px #00000033",
					borderRadius: 1,
					padding: "12px 18px",
					backgroundColor:
						toast.type === "success" ? "var(--green)" : "var(--semantic-300)",
					color: "var(--surface-100)",
					// maxWidth: "444px",
					"& > .MuiSnackbarContent-message": {
						padding: "0px",
                        width: "100%"
					},
				},
			}}
		/>
	);

	return {
		toast: {
			success: (msg: string) => showToast("success", msg),
			error: (msg: string) => showToast("error", msg),
		},
		ToastContainer,
	};
}
