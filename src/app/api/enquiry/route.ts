import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const enquiry = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      serviceType: formData.get('serviceType'),
      premisesType: formData.get('premisesType'),
      jobAddress: formData.get('jobAddress'),
      companyName: formData.get('companyName'),
      message: formData.get('message'),
      files: formData.getAll('photos').map((f) => {
        if (f instanceof File) return { name: f.name, size: f.size, type: f.type }
        return null
      }),
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('[CleerVu Enquiry]', JSON.stringify(enquiry, null, 2))
    }

    // TODO: Integrate email sending (e.g. Resend, NodeMailer, SendGrid)
    // Example: await sendEnquiryEmail(enquiry)

    return NextResponse.json(
      { success: true, message: 'Enquiry received successfully' },
      { status: 200 }
    )
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[CleerVu Enquiry Error]', error)
    }
    return NextResponse.json(
      { success: false, message: 'Failed to process enquiry' },
      { status: 500 }
    )
  }
}
