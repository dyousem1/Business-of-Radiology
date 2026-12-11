// Business of Radiology lecture list.
// To publish a lecture: paste its YouTube link between the quotes after youtube:
// e.g.  youtube: "https://youtu.be/AbCdEfGhIjK"
// Lectures with an empty youtube: "" show as "Coming soon".
const LECTURES = [
  { n: "01", title: "Business of Radiology: Introduction", length: "29:43", youtube: "https://youtu.be/YRP5pyvgdjg" },
  { n: "02", title: "Resource Based Relative Value Unit (RBRVU) System", length: "58:51", youtube: "https://youtu.be/aRFJAp_4zrw" },
  { n: "03", title: "I Want to Make Money in Radiology", length: "32:58", youtube: "https://youtu.be/6CE4-hmQTYo" },
  { n: "04", title: "Governance", length: "39:45", youtube: "https://youtu.be/4U22IyJpmBM" },
  { n: "05", title: "Leadership in Radiology", length: "50:31", youtube: "https://youtu.be/sW0v9jDNdQ0" },
  { n: "06", title: "Strategic Planning", length: "35:58", youtube: "https://youtu.be/PZ6a5-sFLPk" },
  { n: "07", title: "Vernacular of Accounting", length: "41:51", youtube: "https://youtu.be/Ii5JDbSR3u8" },
  { n: "08", title: "Accounts Receivable", length: "37:54", youtube: "https://youtu.be/uMviGhQQS8o" },
  { n: "09", title: "Managing Expenses", length: "48:49", youtube: "https://youtu.be/vAtHcsNm50w" },
  { n: "10", title: "Radiology Practice Valuation", length: "36:50", youtube: "https://youtu.be/18wAHJhfPWc" },
  { n: "11", title: "Improving Physician Performance: Strategies for Squeezing the Most Out of Your Human Resources", length: "1:11:04", youtube: "https://youtu.be/ipvZeQNY7ow" },
  { n: "12", title: "Capital Equipment Purchasing", length: "39:20", youtube: "https://youtu.be/oXUxPh8owEE" },
  { n: "13", title: "Radiology Benefits Management Versus Computerized Order Entry Decision Support", length: "53:39", youtube: "https://youtu.be/34c36SjMLzk" },
  { n: "14", title: "Demystifying Credentialing, Accreditation and Certification", length: "47:43", youtube: "https://youtu.be/qWxPT_yM3MI" },
  { n: "15", title: "Maintenance of Certification", length: "31:41", youtube: "https://youtu.be/n2c8LruFzGk" },
  { n: "16", title: "Physician Employment Contracts", length: "54:18", youtube: "https://youtu.be/aBRcHuStYJQ" },
  { n: "17", title: "Incorporation", length: "34:50", youtube: "https://youtu.be/NRmhvSALB7E" },
  { n: "18", title: "Medical Malpractice Insurance", length: "50:24", youtube: "https://youtu.be/6wXOhOhq2fA" },
  { n: "19", title: "Radiology Grand Rounds: Medical Malpractice (July 21, 2010)", length: "58:11", youtube: "https://youtu.be/8mqF6uS267Q" },
  { n: "20", title: "Malpractice Mitigation", length: "51:42", youtube: "https://youtu.be/SrJAHf1HieE" },
  { n: "21", title: "Self Referral and Stark Laws", length: "33:21", youtube: "https://youtu.be/YXTlTIkCEhI" },
  { n: "22", title: "Practice Dashboards and Metrics", length: "53:16", youtube: "https://youtu.be/lnch9ebj6g4" },
  { n: "23", title: "Communication is Key", length: "46:31", youtube: "https://youtu.be/1IdYzq40BdM" },
  { n: "24", title: "Success in Academia", length: "55:42", youtube: "https://youtu.be/t_xiM8lSg1g" },
  { n: "25", title: "Benchmarking", length: "59:41", youtube: "https://youtu.be/8-QZyiQCOa0" },
  { n: "26", title: "Ethical Issues in Research", length: "44:10", youtube: "https://youtu.be/Dk01IkXKFRI" },
  { n: "27", title: "Payment Schema: Focus on Bundled Payments — Friend or Foe?", length: "37:21", youtube: "https://youtu.be/wR17uOzgqI4" },
  { n: "28", title: "Second Opinion Consultations", length: "59:21", youtube: "https://youtu.be/VZKTbG-02CQ" },
];

// Additional lectures (shown in a second section)
const EXTRAS = [
  { n: "A1", title: "Time Management", length: "1:05:47", youtube: "https://youtu.be/t7_K_UMZQT8" },
  { n: "A2", title: "Fundamentals of RIS & PACS", length: "22:41", youtube: "https://youtu.be/PuyHDTxOdB8" },
];
