// Create an array of 5 intern objects  
const subjects = [  
    { subject: "Intro to web dev, Github & HTML", 
      scores: [89, 85, 90, 95, 100] },

    { subject: "HTML webpage", 
      scores: [70, 75, 78, 82, 79] },

    { subject: "Intro to CSS",
       scores: [88, 92, 85, 90, 87] },  

    { subject: "Flaxbox & Media queries", 
      scores: [60, 65, 68, 70, 72] },

    { subject: "JavaScript basics",
       scores: [95, 93, 90, 98, 100] } 
];

// Function to calculate average score  
function calculateAverage(taskScores) {  
    let sum = 0;  
    for (let i = 0; i < taskScores.length; i++) {  
        sum += taskScores[i]; 
    }  
    let average = sum / taskScores.length;  
    return average; 
}

// Calculate and display averages for each subject
subjects.forEach(function(subject) {  
    let averageScore = calculateAverage(subject.scores);  
    console.log(subject.subject, averageScore);  
});