
import { NextResponse } from 'next/server';

type ContactData = {
  name: string;
  email: string;
  message: string;
};

export async function POST(request: Request) {
  try {
    const data: ContactData = await request.json();

    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const email = typeof data.email === 'string' ? data.email.trim() : '';
    const message =
      typeof data.message === 'string' ? data.message.trim() : '';

    // Validate dữ liệu phía server
    if (!name) {
      return NextResponse.json(
        { error: 'Vui lòng nhập họ tên.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Tin nhắn phải có ít nhất 10 ký tự.' },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { error: 'Nội dung gửi vượt quá giới hạn cho phép.' },
        { status: 400 }
      );
    }

    const endpoint = process.env.FORMSPREE_ENDPOINT;

    if (!endpoint) {
      return NextResponse.json(
        { error: 'Chưa cấu hình dịch vụ gửi email.' },
        { status: 500 }
      );
    }

    // Gửi dữ liệu đến Formspree từ server
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, message }),
      cache: 'no-store',
    });

    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      let errorMessage = 'Không thể gửi tin nhắn. Vui lòng thử lại.';

      if (
        typeof result === 'object' &&
        result !== null &&
        'errors' in result &&
        Array.isArray(result.errors)
      ) {
        const messages = result.errors.flatMap((item) =>
          typeof item === 'object' &&
          item !== null &&
          'message' in item &&
          typeof item.message === 'string'
            ? [item.message]
            : []
        );

        if (messages.length > 0) {
          errorMessage = messages.join(', ');
        }
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi xử lý yêu cầu.' },
      { status: 500 }
    );
  }
}