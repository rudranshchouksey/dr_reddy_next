// app/api/third-party/route.ts
import { apiRequest } from '@/lib/api/axiosInstance';
import axios, { AxiosRequestConfig } from 'axios';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {

    const { searchParams } = new URL(request.url);

    const apiEndpoint = searchParams.get('apiEndpoint') ?? "";
    const apiOptions = searchParams.get('options') ?? {};
    const apiBaseUrl = searchParams.get('baseUrl') ?? "";

    try {
        const { data, status } = await apiRequest(apiEndpoint, apiOptions, apiBaseUrl);

        if (status >= 200 && status < 300) {
            return Response.json(
                typeof data === 'object' && data !== null ? { ...data } : { data },
                { status }
            );
        } else {
            return new Response(
                JSON.stringify({ success: false, error: 'Failed to fetch data from third-party API' }),
                { status }
            );
        }
    } catch (error) {
        console.error('Third-party API error:', error);
        let message = 'Internal server error';
        if (error instanceof Error) {
            message = error.message;
        }
        return new Response(
            JSON.stringify({
                success: false,
                error: message
            }),
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        // Parse incoming request body
        const { baseUrl, apiEndpoint, options } = await req.json();

        // Construct full Axios config
        const axiosConfig: AxiosRequestConfig = {
            ...options,
            url: apiEndpoint,
            baseURL: baseUrl,
        };

        if (typeof options?.body === 'string') {
            axiosConfig.data = JSON.parse(options.body);
        } else if (options?.body) {
            axiosConfig.data = options.body;
        }

        // Make the request using Axios
        const response = await axios.request(axiosConfig);

        return NextResponse.json(response.data, { status: response.status });
    } catch (error: unknown) {
        console.error('Third-party API error:', error);
        return new Response(JSON.stringify({ success: false, error }), { status: 500 });
    }
}