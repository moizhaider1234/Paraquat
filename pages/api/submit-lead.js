export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body;

  // Build the payload with fixed campaign credentials
  const payload = {
    lp_campaign_id: '34866',
    lp_supplier_id: '114935',
    lp_key: 'mw0hjvvqhl136',
    lp_action: body.lp_action || '',
    lp_subid1: body.lp_subid1 || '',
    lp_subid2: body.lp_subid2 || '',
    Agent_Name: body.Agent_Name || '',
    Center_Code: body.Center_Code || '',
    data_source: body.data_source || '',
    ip_adress: body.ip_adress || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '',
    first_name: body.first_name || '',
    last_name: body.last_name || '',
    number1: body.number1 || '',
    email: body.email || '',
    other_cancer_type: body.other_cancer_type || '',
    Diagnosis_Date: body.Diagnosis_Date || '',
    verification_id: body.verification_id || '',
    verification_id_2: body.verification_id_2 || '',
    street: body.street || '',
    city: body.city || '',
    state: body.state || '',
    zip: body.zip || '',
    date_of_birth: body.date_of_birth || '',
    notes: body.notes || '',
    external_id: body.external_id || '',
    currently_working_with_attorney: body.currently_working_with_attorney || '',
    medication: body.medication || '',
    who_is_doctor: body.who_is_doctor || '',
    inquiry_date: body.inquiry_date || '',
    alt_phone: body.alt_phone || '',
    Proof_Of_Cancer: body.Proof_Of_Cancer || '',
    plaid_ID: body.plaid_ID || '',
    Where_Diagnosed: body.Where_Diagnosed || '',
    Diagnosed_Address: body.Diagnosed_Address || '',
    Diagnosed_Phone: body.Diagnosed_Phone || '',
    Diagnosing_Doctor: body.Diagnosing_Doctor || '',
    Where_Treated: body.Where_Treated || '',
    Treated_Address: body.Treated_Address || '',
    Treated_Phone: body.Treated_Phone || '',
    Treated_Doctor: body.Treated_Doctor || '',
    Proof_of_Medication: body.Proof_of_Medication || '',
    Photo_ID_URL: body.Photo_ID_URL || '',
    Social_Security: body.Social_Security || '',
  };

  try {
    const response = await fetch('https://api.leadprosper.io/direct_post', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('LeadProsper submission error:', error);
    return res.status(500).json({
      status: 'ERROR',
      message: 'Failed to submit lead. Please try again.',
    });
  }
}
