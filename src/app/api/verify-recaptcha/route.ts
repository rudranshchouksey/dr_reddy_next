import { RECAPTCHA_SECRET_KEY, RECAPTCHA_VERIFY_URL } from '@/lib/config/config';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { token } = await req.json();

        // Validate token
        if (!token) {
            return NextResponse.json(
                { success: false, message: 'Missing reCAPTCHA token.' },
                { status: 400 }
            );
        }

        // Validate secret key
        if (!RECAPTCHA_SECRET_KEY) {
            return NextResponse.json(
                { success: false, message: 'Server misconfiguration: reCAPTCHA secret key not found.' },
                { status: 500 }
            );
        }

        // Verify token with Google
        const response = await fetch(RECAPTCHA_VERIFY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `secret=${RECAPTCHA_SECRET_KEY}&response=${token}`,
        });

        if (!response.ok) {
            return NextResponse.json(
                { success: false, message: 'Failed to contact reCAPTCHA verification server.' },
                { status: 502 }
            );
        }

        const data = await response.json();

        if (!data.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'reCAPTCHA verification failed.',
                    errors: data['error-codes'] || [],
                },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { success: true, message: 'reCAPTCHA verified successfully.' },
            { status: 200 }
        );
    } catch (error) {
        console.error('reCAPTCHA verification error:', error);
        return NextResponse.json(
            { success: false, message: 'Server error during reCAPTCHA verification.' },
            { status: 500 }
        );
    }
}