"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { useMediaQuery } from "react-responsive";
import axios from "axios";
import ReactGA from "react-ga4";

import Img2 from "@/assets/images/productInfo/productInfo1.png";
import ImgMobile from "@/assets/images/productInfo/productInfoMobile1.png";
import DownloadIcon from "@/assets/images/productInfo/downloadPrimary.svg";
import ProductInfoCoverImg from "@/assets/images/productInfo/productInfoCoverImg.png";
import QrErrorImg from "@/assets/images/productInfo/qrErrorImg.svg";

interface ProductInfo {
	plantName?: string;
	plantAddress?: string;
	productImg?: string;
	pilFile?: string;
	uniquePICode?: string;
	skuCode?: string;
	brandName?: string;
	genericDrugName?: string;
	manufacturingLicenseNo?: string;
	manufacturingDate?: string;
	expiryDate?: string;
}

interface DrupalApiResponse {
	data: {
		data: {
			attributes: {
				title?: string;
				field_sku_code?: string;
				field_brand_name?: string;
				field_generic_name_of_the_drug?: string;
				field_text?: string;
			};
			relationships: {
				field_plant_name: {
					data: { id: string };
				};
				field_image: {
					data?: { id: string };
				};
				field_flile: {
					data?: { id: string };
				};
			};
		}[];
		included: {
			id: string;
			attributes: {
				title?: string;
				field_address?: string;
				uri?: { url: string };
			};
		}[];
	};
}

const ProductInfoView: React.FC = () => {
	const params = useParams();
	const gtin = params.gtin ?? "";
	const gs1 = params.gs1 ?? "";
	const isBigScreen = useMediaQuery({ query: "(min-width: 1024px)" });

	const [fullInfoBool, setFullInfoBool] = useState<boolean>(false);
	const [batchNo, setBatchNo] = useState<string>("");
	const [productInfo, setProductInfo] = useState<ProductInfo>({});
	const [noDataBool, setNoDataBool] = useState<boolean>(false);
	const [errorBool, setErrorBool] = useState<boolean>(false);

	useEffect(() => {
		const fetchData = async () => {
			if (String(gtin) === "08901148267756") {
				let path = window.location.pathname;
				path = path.replace(gtin, "08901148239876");
				window.location.pathname = path;
			} else {
				const response = await fetch(
					`/api/server-api-call?apiEndpoint=${encodeURIComponent(
						"jsonapi/node/product_master?include=field_flile,field_image,field_plant_name&filter[title]=(${gs1})${gtin}"
					)}`,
					{
						method: "GET",
						headers: { "Content-Type": "application/json" },
						cache: "no-store",
					}
				);

				if (!response.ok) throw new Error("Failed to fetch data");
				const data = await response.json();
				makeData(data);

				// axios
				// 	.get(
				// 		`${process.env.NEXT_PUBLIC_API_BASE_URL}/jsonapi/node/product_master?include=field_flile,field_image,field_plant_name&filter[title]=(${gs1})${gtin}`
				// 	)
				// 	.then((res) => {
				// 		makeData(res);
				// 	})
				// 	.catch((err) => {
				// 		console.error(err, "-=-=-=  ERR");
				// 	});
			}
		};

		fetchData();
	}, []);

	const makeData = (apiResp: DrupalApiResponse) => {
		if (apiResp.data.data && apiResp.data.data.length > 0) {
			setNoDataBool(false);

			const dataItem = apiResp.data.data[0];
			const tempObj: ProductInfo = {};

			const plantId = dataItem.relationships.field_plant_name.data.id;
			const productImgId = dataItem.relationships.field_image.data?.id || "";
			const pilFileId = dataItem.relationships.field_flile.data?.id || "";

			for (const include of apiResp.data.included) {
				if (include.id === plantId) {
					tempObj.plantName = include.attributes.title || "";
					tempObj.plantAddress = include.attributes.field_address || "";
				} else if (include.id === productImgId) {
					tempObj.productImg = `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}${
						include.attributes.uri?.url || ""
					}`;
				} else if (include.id === pilFileId) {
					tempObj.pilFile = `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL}${
						include.attributes.uri?.url || ""
					}`;
				}
			}

			setProductInfo({
				...tempObj,
				uniquePICode: dataItem.attributes.title || "",
				skuCode: dataItem.attributes.field_sku_code || "",
				brandName: dataItem.attributes.field_brand_name || "",
				genericDrugName:
					dataItem.attributes.field_generic_name_of_the_drug || "",
				manufacturingLicenseNo: dataItem.attributes.field_text || "",
			});
		} else {
			setNoDataBool(true);
			setProductInfo({});
		}
	};

	const getImpDates = () => {
		axios
			.get(
				`${
					process.env.NEXT_PUBLIC_BASE_IMAGE_URL
				}/api/product/details/(${gs1})${gtin}?batchNo=${batchNo.toUpperCase()}`
			)
			.then((res) => {
				ReactGA.initialize(process.env.googleAnalyticsKey as string);
				ReactGA.set({ product_name: `(${gs1})${gtin}` });

				if (
					res.data &&
					!Array.isArray(res.data) &&
					res.data?.DATE_OF_MANUFACTURING
				) {
					setProductInfo((prev) => ({
						...prev,
						manufacturingDate: res.data.DATE_OF_MANUFACTURING,
						expiryDate: res.data.DATE_OF_EXPIRY,
					}));

					setBatchNo(batchNo.toUpperCase());
					setFullInfoBool(true);
					setErrorBool(false);

					ReactGA.set({ status: "Success" });
					ReactGA.event({
						category: "Batch Success",
						label: `(${gs1})${gtin}`,
						action: batchNo,
						nonInteraction: true,
						transport: "xhr",
					});
				} else {
					setErrorBool(true);
					ReactGA.set({ status: "Failed" });
					ReactGA.event({
						category: "Batch Failed",
						label: `(${gs1})${gtin}`,
						action: batchNo,
						nonInteraction: true,
						transport: "xhr",
					});
				}
			})
			.catch((err) => {
				setErrorBool(true);
				console.error(err, "-=-=-=  ERR");
			});
	};

	return (
		<MainContainer>
			{noDataBool ? (
				<ErrorContainer $isBigScreen={isBigScreen}>
					<ErrorWrapper>
						<img src={QrErrorImg.src} alt="error" />
						<QrErrorMsg>
							Wrong QR code scanned
							<br />
							or
							<br />
							QR code application not responding
						</QrErrorMsg>
					</ErrorWrapper>
				</ErrorContainer>
			) : (
				<>
					<TopContainer>
						<LeftImage>
							<img
								src={isBigScreen ? Img2.src : ImgMobile.src}
								alt="Background"
							/>
						</LeftImage>
						<RightText>
							<h1>Product Information Portal</h1>
							<p>
								This portal will provide you with details regarding your
								medicine such as manufacturing and expiry dates. Please enter
								the batch number printed on your strip or box below.
							</p>
						</RightText>
					</TopContainer>

					<InfoContainer>
						<CoverImg src={ProductInfoCoverImg.src} alt="product cover" />
						<div className="info-body">
							<InputContainer>
								<input
									type="text"
									value={batchNo}
									onChange={(e) => setBatchNo(e.target.value)}
									placeholder="Enter Batch Number"
									maxLength={8}
									disabled={noDataBool}
									onKeyPress={(e) => e.key === "Enter" && getImpDates()}
								/>
								<button onClick={getImpDates} disabled={noDataBool}>
									Search
								</button>
							</InputContainer>

							{productInfo && productInfo.plantName && (
								<>
									<ProductDetails>
										<div className="left">
											<h2>Manufacturing Address</h2>
											<p>{productInfo.plantName}</p>
											<p>{productInfo.plantAddress}</p>
										</div>

										<div className="right">
											<h2>Product Image</h2>
											<img src={productInfo.productImg || ""} alt="product" />
										</div>
									</ProductDetails>

									<ProductDetails>
										<div className="left">
											<h2>Brand Name</h2>
											<p>{productInfo.brandName}</p>
											<h2>Generic Name of the Drug</h2>
											<p>{productInfo.genericDrugName}</p>
											<h2>Manufacturing License Number</h2>
											<p>{productInfo.manufacturingLicenseNo}</p>
										</div>

										<div className="right">
											<h2>Download Patient Information Leaflet</h2>
											{productInfo.pilFile ? (
												<a
													href={productInfo.pilFile}
													target="_blank"
													rel="noopener noreferrer"
												>
													<img src={DownloadIcon} alt="download" />
												</a>
											) : (
												<p>N/A</p>
											)}
										</div>
									</ProductDetails>

									{fullInfoBool && (
										<ProductDetails>
											<div className="left">
												<h2>Manufacturing Date</h2>
												<p>{productInfo.manufacturingDate}</p>
												<h2>Expiry Date</h2>
												<p>{productInfo.expiryDate}</p>
											</div>
										</ProductDetails>
									)}

									{errorBool && (
										<ErrorWrapper>
											<img src={QrErrorImg} alt="error" />
											<p>
												No data found for this batch number. Please verify your
												input.
											</p>
										</ErrorWrapper>
									)}
								</>
							)}
						</div>
					</InfoContainer>
				</>
			)}
		</MainContainer>
	);
};

export default ProductInfoView;

// Styled Components
const MainContainer = styled.div``;

const TopContainer = styled.div`
	display: flex;
	flex-wrap: wrap;
	padding: 2rem;
	background: #f6f6f6;
`;

const LeftImage = styled.div`
	flex: 1;
	img {
		width: 100%;
		height: auto;
	}
`;

const RightText = styled.div`
	flex: 1;
	padding: 1rem;
	h1 {
		font-size: 2rem;
	}
`;

const InfoContainer = styled.div`
	padding: 2rem;
	.info-body {
		margin-top: 2rem;
	}
`;

const InputContainer = styled.div`
	display: flex;
	gap: 1rem;
	margin-bottom: 2rem;
	input {
		flex: 1;
		padding: 0.5rem;
	}
	button {
		padding: 0.5rem 1rem;
	}
`;

const CoverImg = styled.img`
	width: 100%;
	height: auto;
	margin-bottom: 2rem;
`;

const ProductDetails = styled.div`
	display: flex;
	justify-content: space-between;
	margin-bottom: 2rem;
	.left {
		flex: 1;
		padding-right: 1rem;
	}
	.right {
		flex: 1;
		text-align: center;
	}
`;

const QrErrorMsg = styled.p`
	font-family: Drlcircular;
	color: #676767;
	font-style: normal;
	font-weight: 700;
	font-size: 20px;
	line-height: 110%;
	text-align: center;
	letter-spacing: 0em;
`;

const ErrorContainer = styled.div<{ $isBigScreen: boolean }>`
	display: flex;
	flex-direction: column;
	justify-content: center;
	min-height: 60dvh;
	padding: ${({ $isBigScreen }) => ($isBigScreen ? "64px" : "32px")};

	${QrErrorMsg} {
		font-size: ${({ $isBigScreen }) => ($isBigScreen ? "24px" : "20px")};
		line-height: ${({ $isBigScreen }) => ($isBigScreen ? "25px" : "110%")};
	}

	img {
		margin-bottom: ${({ $isBigScreen }) => ($isBigScreen ? "40px" : "70px")};
		width: ${({ $isBigScreen }) => ($isBigScreen ? "35%" : "70%")};
	}
`;

const ErrorWrapper = styled.div`
	text-align: center;
	color: red;
`;
