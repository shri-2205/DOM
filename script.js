// script.js
// ----------------------------------------------------
// 1. MOCK DATA (SAMPLE DATA - talents_supported field added)
// ----------------------------------------------------
const college_data = [
    {
        name: "College of Engineering, Guindy (CEG)",
        course: "B.E. Computer Science & Engineering (CSE)",
        min_cutoff: 198.5,
        community_quota: ["OC", "BC", "MBC", "SC"],
        fees_yearly: 25000,
        scholarships: "State Govt. Scholarship (SC/ST/BC), First Graduate Scheme",
        interest_match: ["Coding", "Technology"],
        talents_supported: ["Cricket", "Debate", "Leadership"], // New field
        details: "Top-tier government university constituent college."
    },
    {
        name: "PSG Tech, Coimbatore",
        course: "B.Tech. Mechanical Engineering",
        min_cutoff: 195.5,
        community_quota: ["OC", "BC", "MBC"],
        fees_yearly: 75000,
        scholarships: "Merit-based scholarships, Sports Quota Fee Waiver",
        interest_match: ["Mechanical", "Core"],
        talents_supported: ["Cricket", "Music", "Leadership"],
        details: "Renowned for its core engineering departments."
    },
    {
        name: "Madras Arts & Science College",
        course: "B.Com. General",
        min_cutoff: 170.0,
        community_quota: ["BC", "MBC", "SC", "ST"],
        fees_yearly: 30000,
        scholarships: "Post Matric Scholarship, Economic Assistance",
        interest_match: ["Business"],
        talents_supported: ["Music", "Debate"],
        details: "Quality commerce education with support for arts/debate clubs."
    },
    {
        name: "Velore Private University",
        course: "B.Tech. Information Technology (IT)",
        min_cutoff: 150.0, 
        community_quota: ["OC", "BC", "MBC", "SC", "ST"],
        fees_yearly: 200000,
        scholarships: "High Mark Merit Scholarship, Fee Waiver for National Level Sports",
        interest_match: ["Coding", "Technology"],
        talents_supported: ["Cricket", "Leadership"],
        details: "Private university emphasizing sports and extracurricular leadership."
    }
];

// ----------------------------------------------------
// 2. FILTERING LOGIC FUNCTION
// ----------------------------------------------------

function filterColleges() {
    // 1. Get user inputs
    const userMark = parseFloat(document.getElementById('userMark').value);
    const userCommunity = document.getElementById('userCommunity').value;
    const userInterest = document.getElementById('userInterest').value;
    const userTalent = document.getElementById('userTalent').value; // New Talent Input
    
    const resultsDiv = document.getElementById('results');

    resultsDiv.innerHTML = ''; // Clear previous results

    // Validation Check
    if (isNaN(userMark) || userCommunity === "" || userInterest === "") {
        resultsDiv.innerHTML = '<p class="no-results text-danger">⚠️ Mark, Community, and Course Interest selection are mandatory.</p>';
        return;
    }

    // 2. Filter the data based on inputs
    const matchingColleges = college_data.filter(college => {
        let isMarkEligible = userMark >= college.min_cutoff;
        let isCommunityEligible = college.community_quota.includes(userCommunity);
        let isInterestMatching = college.interest_match.includes(userInterest);
        
        // Talent check: If a specific talent is chosen (and it's not "None"), the college must support it.
        let isTalentMatching = (userTalent === "" || userTalent === "None") || college.talents_supported.includes(userTalent);

        // All conditions must be met
        return isMarkEligible && isCommunityEligible && isInterestMatching && isTalentMatching;
    });

    // ----------------------------------------------------
    // 3. Display the Results
    // ----------------------------------------------------

    if (matchingColleges.length > 0) {
        matchingColleges.forEach(college => {
            const card = document.createElement('div');
            card.className = 'card college-card mb-3 shadow-sm';
            
            let scholarshipInfo = college.scholarships;
            
            // Highlight Talent Quota if it matches
            if (userTalent !== "" && userTalent !== "None" && college.talents_supported.includes(userTalent)) {
                scholarshipInfo += ` | **Special Talent Quota (${userTalent}) benefit available.**`;
            }

            card.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title text-success">${college.name}</h5>
                    <p class="card-text">
                        <strong>Course:</strong> ${college.course} | 
                        <strong>Min Cutoff:</strong> ${college.min_cutoff} (Eligible)<br>
                        <strong>Community Quota:</strong> ${college.community_quota.join(', ')}<br>
                        <strong>Annual Fee (Approx):</strong> <span class="text-danger">₹ ${college.fees_yearly.toLocaleString('en-IN')}</span>
                    </p>
                    <p class="mb-0"><strong>Scholarships / Benefits:</strong> ${scholarshipInfo}</p>
                    <p class="mb-0 text-info"><strong>Supported Talents:</strong> ${college.talents_supported.join(', ')}</p>
                    <small class="text-muted">${college.details}</small>
                </div>
            `;
            resultsDiv.appendChild(card);
        });
    } else {
        resultsDiv.innerHTML = '<p class="no-results text-danger text-center p-3 border border-danger rounded">❌ No colleges match your current criteria. Try adjusting your selections.</p>';
    }
}