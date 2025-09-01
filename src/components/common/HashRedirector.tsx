"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const redirectMap: Record<string, string> = {
	"/business-and-capabilities#our-capabilities": "/business-and-capabilities",
	"/articles?4#3879f6d7-63f6-471b-86fa-33f37e219046":
		"/manufacturing-and-supply",
	"/articles?4#e6ff2369-2fb3-4e5d-af9e-2ced02cb869d": "/digitalisation",
	"/articles?4#c008be91-dbb4-4bf8-b4b2-e516d101eb80":
		"/research-and-development",
	"/business-responsibility-and-sustainability#community-initiatives":
		"/our-people-and-our-citizenship/initiatives",
	"/who-we-are#Journey-so-far": "/our-journey",
	"/who-we-are#leadership": "/meet-our-leadership",
	"/who-we-are#our-founder": "/our-founder",
	"/articles?4#39ef23b6-c634-4998-ae00-891c57a19c7b": "/generics",
	"/articles?4#960282ae-bdcf-41e4-b671-c963d73f63e7": "/branded-generics",
	"/articles?4#1236bd34-94f5-443a-b335-6ef78870725c":
		"/active-pharmaceutical-ingredients",
	"/articles?4#fef3acb3-2ddc-47f1-8c35-7b3e0014cfdf": "/biosimilars",
	"/articles?4#b958415d-3d35-4745-a85f-810e591bee91": "/novel-molecules",
	"/job-seeker#refer": "/our-people-and-our-citizenship/humans-of-dr-reddy-s",
	"/LifeAtDrReddys#employee-enrichment-programmes": "/employee-programs",
};

export default function HashRedirector() {
	console.log("HashRedirector mounted");

	const router = useRouter();

	useEffect(() => {
		const fullPath =
			window.location.pathname + window.location.search + window.location.hash;


		const redirectTo = redirectMap[fullPath];
		if (redirectTo) {
			console.log('isRedirecting');
			
			router.replace(redirectTo);
		}
	}, []);

	return null;
}
