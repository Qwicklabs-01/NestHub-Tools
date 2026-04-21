/**
 * Interview Question Gen Logic
 * Handles: Category management and randomized prompt retrieval
 */

document.addEventListener('DOMContentLoaded', () => {
    const qDisplay = document.getElementById('q-display');
    const qCatLabel = document.getElementById('q-category');
    const btnNext = document.getElementById('btn-next');
    const catItems = document.querySelectorAll('.cat-item');

    const questionDB = {
        behavioral: [
            "Tell me about a time you had to handle a conflict within your team.",
            "Describe a situation where you failed. How did you handle it?",
            "Tell me about a time you had to prioritize multiple competing deadlines.",
            "Describe a time you went above and beyond for a client or project.",
            "Tell me about a difficult decision you had to make in the last year.",
            "How do you handle receiving critical feedback from a manager?",
            "Describe a time you had to work with someone whose personality was very different from yours.",
            "Tell me about a time you showed leadership even if you weren't in a formal leadership role."
        ],
        engineering: [
            "Explain a complex technical concept to me as if I were a non-technical person.",
            "What is the most interesting technical challenge you've solved recently?",
            "How do you ensure your code is readable and maintainable?",
            "What is your process for debugging a production issue under pressure?",
            "Explain the difference between a SQL and NoSQL database. When would you use each?",
            "How do you stay up-to-date with new technologies and frameworks?",
            "Tell me about a time you had to optimize code for performance.",
            "What are the pros and cons of microservices architecture?"
        ],
        sales: [
            "Tell me about the most difficult sale you've ever closed.",
            "How do you handle a prospect who is happy with their current provider?",
            "Describe your process for qualifying a new lead.",
            "How do you handle rejection after puting in significant effort into a deal?",
            "Tell me about a time you lost a deal. What would you do differently now?",
            "How do you keep yourself motivated during a slow sales month?",
            "Describe a time you had to negotiate a complex contract with multiple stakeholders.",
            "What is your approach to building long-term relationships with clients?"
        ],
        management: [
            "How do you handle a high-performing employee who is a 'cultural mismatch'?",
            "Tell me about a time you had to deliver bad news to your team.",
            "How do you balance being a manager with being an individual contributor?",
            "Describe your process for setting and tracking team goals.",
            "How do you foster a culture of diversity and inclusion in your team?",
            "Tell me about a time you had to manage an underperforming employee.",
            "How do you handle pressure from upper management when your team is already at capacity?",
            "What is your philosophy on delegating tasks versus micro-managing?"
        ],
        difficult: [
            "Why should we hire you instead of someone with more experience?",
            "If you could change one thing about our product right now, what would it be?",
            "Tell me something about yourself that isn't on your resume.",
            "Where do you see yourself in 5 years, and how does this role help you get there?",
            "What is your biggest weakness, and what are you doing to improve it?",
            "What is the most difficult criticism you've ever received?",
            "Tell me about a time you disagreed with a company policy. What did you do?",
            "If you were the CEO of this company, what would be your first priority?"
        ]
    };

    let currentCat = 'behavioral';

    const getNext = () => {
        const list = questionDB[currentCat];
        const randomQ = list[Math.floor(Math.random() * list.length)];
        
        // Add a quick fade effect
        qDisplay.style.opacity = 0;
        setTimeout(() => {
            qDisplay.textContent = randomQ;
            qDisplay.style.opacity = 1;
        }, 150);
    };

    // Listeners
    catItems.forEach(item => {
        item.addEventListener('click', () => {
            catItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentCat = item.dataset.cat;
            qCatLabel.textContent = item.textContent.trim();
            getNext();
        });
    });

    btnNext.addEventListener('click', getNext);

    // Initial
    getNext();
});
