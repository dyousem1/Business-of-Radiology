// Business of Radiology lecture list.
// To publish a lecture: paste its YouTube link between the quotes after youtube:
// e.g.  youtube: "https://youtu.be/AbCdEfGhIjK"
// Lectures with an empty youtube: "" show as "Coming soon".
const LECTURES = [
  { n: "01", title: "Business of Radiology: Introduction", length: "29:43", youtube: "https://youtu.be/sTNcyQC79IE" },
  { n: "02", title: "Resource Based Relative Value Unit (RBRVU) System", length: "58:51", youtube: "https://youtu.be/pXFThfURLKk" },
  { n: "03", title: "I Want to Make Money in Radiology", length: "32:58", youtube: "https://youtu.be/pY2FWZs8mZs" },
  { n: "04", title: "Governance", length: "39:45", youtube: "https://youtu.be/r3enqlnMMs8" },
  { n: "05", title: "Leadership in Radiology", length: "50:31", youtube: "https://youtu.be/kCV9jx7GRBg" },
  { n: "06", title: "Strategic Planning", length: "35:58", youtube: "https://youtu.be/Tt5dmcgLSnA" },
  { n: "07", title: "Vernacular of Accounting", length: "41:51", youtube: "https://youtu.be/alajy1C-D1w" },
  { n: "08", title: "Accounts Receivable", length: "37:54", youtube: "https://youtu.be/eMMNw0vKyC8" },
  { n: "09", title: "Managing Expenses", length: "48:49", youtube: "https://youtu.be/LfPTBza-4jY" },
  { n: "10", title: "Radiology Practice Valuation", length: "36:50", youtube: "https://youtu.be/emkfIKQz078" },
  { n: "11", title: "Improving Physician Performance: Strategies for Squeezing the Most Out of Your Human Resources", length: "1:11:04", youtube: "" },
  { n: "12", title: "Capital Equipment Purchasing", length: "39:20", youtube: "" },
  { n: "13", title: "Radiology Benefits Management Versus Computerized Order Entry Decision Support", length: "53:39", youtube: "" },
  { n: "14", title: "Demystifying Credentialing, Accreditation and Certification", length: "47:43", youtube: "" },
  { n: "15", title: "Maintenance of Certification", length: "31:41", youtube: "" },
  { n: "16", title: "Physician Employment Contracts", length: "54:18", youtube: "" },
  { n: "17", title: "Incorporation", length: "34:50", youtube: "" },
  { n: "18", title: "Medical Malpractice Insurance", length: "50:24", youtube: "" },
  { n: "19", title: "Radiology Grand Rounds: Medical Malpractice (July 21, 2010)", length: "58:11", youtube: "" },
  { n: "20", title: "Malpractice Mitigation", length: "51:42", youtube: "" },
  { n: "21", title: "Self Referral and Stark Laws", length: "33:21", youtube: "" },
  { n: "22", title: "Practice Dashboards and Metrics", length: "53:16", youtube: "" },
  { n: "23", title: "Communication is Key", length: "46:31", youtube: "" },
  { n: "24", title: "Success in Academia", length: "55:42", youtube: "" },
  { n: "25", title: "Benchmarking", length: "59:41", youtube: "" },
  { n: "26", title: "Ethical Issues in Research", length: "44:10", youtube: "" },
  { n: "27", title: "Payment Schema: Focus on Bundled Payments — Friend or Foe?", length: "37:21", youtube: "" },
  { n: "28", title: "Second Opinion Consultations", length: "59:21", youtube: "" },
];

// Additional lectures (shown in a second section)
const EXTRAS = [
  { n: "A1", title: "Accelerating Edited MRS", length: "26:05", youtube: "" },
  { n: "A2", title: "Fundamentals of RIS & PACS", length: "22:40", youtube: "" },
  { n: "A3", title: "High Resolution MRI of the Cranial Nerves", length: "54:50", youtube: "" },
  { n: "A4", title: "Radiology Grand Rounds, Nov. 17, 2016", length: "1:01:28", youtube: "" },
  { n: "A5", title: "Susceptibility-Weighted Images of the Brain", length: "42:25", youtube: "" },
  { n: "A6", title: "Time Management", length: "1:05:47", youtube: "" },
  { n: "A7", title: "Your Academic Clinical Practice Toolkit: Maximizing Your Success — Day 1", length: "4:39:51", youtube: "" },
  { n: "A8", title: "Your Academic Clinical Practice Toolkit: Maximizing Your Success — Day 2", length: "4:23:28", youtube: "" },
];
