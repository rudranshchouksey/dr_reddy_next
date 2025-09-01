"use client";

import React, { useEffect, useState } from "react";
import { withCookies, Cookies } from "react-cookie";
import BioMedicalMonthlyReports from "./BioMedicalMonthlyReports";
import HeroSection from "./heroSection";
import { Box } from "@mui/material";
interface BioMedicalProps {
	cookies: Cookies;
	location?: {
		hash: string;
	};
}

type PartialState = {
	renderPageBool?: boolean;
	cookieBool?: boolean;
};

const scripts = [
	{
		loading: fetch("/webflow_javascript/jquery-3.5.1.min.js").then((body) =>
			body.text()
		),
		isAsync: false,
		lastOne: false,
	},
	{
		loading: fetch("/webflow_javascript/dr-reddy.js").then((body) =>
			body.text()
		),
		isAsync: false,
		lastOne: false,
	},
	{
		loading: Promise.resolve(
			'document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".menu-button").forEach(e=>{e.addEventListener("click",function(){this.x=((this.x||0)+1)%2,this.x?document.querySelectorAll("body").forEach(e=>e.classList.add("no-scroll")):document.querySelectorAll("body").forEach(e=>e.classList.remove("no-scroll"))})})});'
		),
		isAsync: false,
		lastOne: true,
	},
];

const BioMedical: React.FC<BioMedicalProps> = () => {
	const [renderPageBool, setRenderPageBool] = useState<boolean>(false);
	const [cookieBool, setCookieBool] = useState<boolean>(true);

	useEffect(() => {
		const htmlEl = document.querySelector("html");
		if (htmlEl) {
			htmlEl.dataset["wfPage"] = "60952b8da0e26580fc1fde12";
			htmlEl.dataset["wfSite"] = "60952b8da0e265187c1fde0e";
		}

		// Chain scripts loading and evaluation
		scripts.reduce((chain, script) => {
			return chain.then(() => {
				return script.loading.then((code) => {
					new Function(`with (this) { eval(arguments[0]) }`).call(window, code);
					if (script.lastOne) {
						setRenderPageBool(true);
					}
				});
			});
		}, Promise.resolve());
	}, []);

	return (
		<Box style={{ marginTop: "10px" }}>
			<HeroSection
				state={{
					renderPageBool,
					cookieBool,
					title: "BIOMEDICAL MONTHLY REPORTS",
				}}
				updateState={(changeState: PartialState) => {
					if ("renderPageBool" in changeState)
						setRenderPageBool(changeState.renderPageBool!);
					if ("cookieBool" in changeState)
						setCookieBool(changeState.cookieBool!);
				}}
			/>
			<BioMedicalMonthlyReports />
		</Box>
	);
};

export default withCookies(BioMedical);
