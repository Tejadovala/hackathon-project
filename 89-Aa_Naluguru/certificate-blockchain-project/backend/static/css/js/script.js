function issueCertificate() {
    const issuer = document.getElementById('issuer').value;
    const recipient = document.getElementById('recipient').value;
    const certID = document.getElementById('certID').value;
    const course = document.getElementById('course').value;
    const issueDate = document.getElementById('issueDate').value;

    alert(`Certificate Issued for ${recipient} by ${issuer}`);
    // Save to blockchain here
}

function verifyCertificate() {
    const id = document.getElementById('verifyID').value;
    const result = document.getElementById('verifyResult');

    if (id.startsWith("CERT-")) {
        result.textContent = "Certificate is valid.";
    } else {
        result.textContent = "Invalid Certificate ID.";
    }
}

function refreshBlockchain() {
    const data = document.getElementById('blockchainData');
    data.textContent = "Block 1: CERT-2024-001, John Doe\nBlock 2: CERT-2024-002, Jane Smith";
}
