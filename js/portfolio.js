// Sample data (this could come from a database or API in a real application)
const lawyers = {
    1: {
        name: "Jane Smith",
        specialization: "Criminal Law",
        experience: "15 years",
        bio: "John Doe is a seasoned lawyer specializing in criminal law.",
        photo: "img/lawyer1.avif"
    },
    2: {
        name: "John Doe",
        specialization: "Corporate Law",
        experience: "20 years",
        bio: "John Doe is a seasoned criminal defense attorney with over 15 years of experience in handling complex cases. He has successfully represented numerous clients in high-profile cases and is known for his strategic approach and dedication to justice.",
        photo: "img/lawyer2.jpg"
    },
    3: {
        name: "Henry smith",
        specialization: "Tax Law",
        experience: "8 years",
        bio: "Jane Smith is an expert in corporate law with a decade of experience.",
        photo: "img/lawyer3.jpg"
    },
    4: {
        name: "Jane Smith",
        specialization: "Family Law",
        experience: "13 years",
        bio: "Jane Smith is an expert in corporate law with a decade of experience.",
        photo: "img/lawyer4.jpg"
    }
    // Add more lawyers as needed
};

// Function to get query parameters from the URL
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Load the lawyer details based on the ID in the URL
window.onload = function() {
    const lawyerId = getQueryParam('id');
    if (lawyerId && lawyers[lawyerId]) {
        const lawyer = lawyers[lawyerId];
        document.getElementById('lawyer-name').textContent = lawyer.name;
        document.getElementById('lawyer-specialization').textContent = `Specialization: ${lawyer.specialization}`;
        document.getElementById('lawyer-experience').textContent = `Experience: ${lawyer.experience}`;
        document.getElementById('lawyer-bio').textContent = lawyer.bio;
        document.getElementById('lawyer-photo').src = lawyer.photo;
    } else {
        // Handle the case where the lawyer is not found
        document.getElementById('lawyer-name').textContent = "Lawyer Not Found";
        document.getElementById('lawyer-specialization').style.display = "none";
        document.getElementById('lawyer-experience').style.display = "none";
        document.getElementById('lawyer-bio').textContent = "Sorry, we couldn't find the details for this lawyer.";
        document.getElementById('lawyer-photo').style.display = "none";
    }
};
