/**
 * JavaScript Student Result Calculator
 * Unit II: Variables, Data Types, Functions, Control Flow
 */

// DOM Elements - Inputs & Form
const form = document.getElementById('calculator-form');
const studentNameInput = document.getElementById('student-name');
const subject1Input = document.getElementById('subject-1');
const subject2Input = document.getElementById('subject-2');
const subject3Input = document.getElementById('subject-3');

// DOM Elements - Buttons
const btnCalculate = document.getElementById('btn-calculate');
const btnReset = document.getElementById('btn-reset');

// DOM Elements - States & Outputs
const resultEmpty = document.getElementById('result-empty');
const resultActive = document.getElementById('result-active');
const resAvatarChar = document.getElementById('res-avatar-char');
const resName = document.getElementById('res-name');
const resTotal = document.getElementById('res-total');
const resPercentage = document.getElementById('res-percentage');
const resGrade = document.getElementById('res-grade');
const resProgressFill = document.getElementById('res-progress-fill');
const progressPercentageLabel = document.getElementById('progress-percentage-label');
const reportTableBody = document.getElementById('report-table-body');
const resStatusBox = document.getElementById('res-status-box');
const resStatusIcon = document.getElementById('res-status-icon');
const resStatus = document.getElementById('res-status');
const resMessage = document.getElementById('res-message');

// Configuration
const PASS_CRITERIA_PERCENTAGE = 40.0;
const SUBJECT_PASS_THRESHOLD = 40.0;
const MAX_MARKS_PER_SUBJECT = 100.0;
const TOTAL_SUBJECTS = 3;
const MAX_TOTAL_MARKS = MAX_MARKS_PER_SUBJECT * TOTAL_SUBJECTS;

/**
 * Validates the student's name
 * @param {string} name 
 * @returns {boolean}
 */
function isValidName(name) {
  const trimmed = name.trim();
  const nameRegex = /^[a-zA-Z\s]{2,50}$/;
  return trimmed.length >= 2 && nameRegex.test(trimmed);
}

/**
 * Validates individual subject marks
 * @param {number} marks 
 * @returns {boolean}
 */
function isValidMarks(marks) {
  return !isNaN(marks) && marks >= 0 && marks <= MAX_MARKS_PER_SUBJECT;
}

/**
 * Calculates the total marks of the student
 * @param {number} m1 
 * @param {number} m2 
 * @param {number} m3 
 * @returns {number}
 */
function calculateTotal(m1, m2, m3) {
  return m1 + m2 + m3;
}

/**
 * Calculates the percentage based on total marks
 * @param {number} totalMarks 
 * @returns {number}
 */
function calculatePercentage(totalMarks) {
  return (totalMarks / MAX_TOTAL_MARKS) * 100;
}

/**
 * Determines grading and subject-specific evaluation (Control Flow & nested If-Else)
 * @param {number} s1 
 * @param {number} s2 
 * @param {number} s3 
 * @param {number} percentage 
 * @returns {object} { isPass: boolean, letterGrade: string, subjects: object }
 */
function evaluatePerformance(s1, s2, s3, percentage) {
  // Check pass condition for each individual subject
  const s1Passed = s1 >= SUBJECT_PASS_THRESHOLD;
  const s2Passed = s2 >= SUBJECT_PASS_THRESHOLD;
  const s3Passed = s3 >= SUBJECT_PASS_THRESHOLD;
  
  // Overall status: must pass all individual subjects AND achieve overall passing percentage
  const isOverallPass = s1Passed && s2Passed && s3Passed && (percentage >= PASS_CRITERIA_PERCENTAGE);
  
  let letterGrade = 'F';
  
  // Determine Grade using if-else if-else control flow
  if (!isOverallPass) {
    letterGrade = 'F'; // Overall failure gets F
  } else if (percentage >= 90) {
    letterGrade = 'A+';
  } else if (percentage >= 80) {
    letterGrade = 'A';
  } else if (percentage >= 70) {
    letterGrade = 'B';
  } else if (percentage >= 60) {
    letterGrade = 'C';
  } else if (percentage >= 40) {
    letterGrade = 'D';
  } else {
    letterGrade = 'F';
  }
  
  return {
    isPass: isOverallPass,
    letterGrade: letterGrade,
    subjects: {
      s1: { score: s1, passed: s1Passed },
      s2: { score: s2, passed: s2Passed },
      s3: { score: s3, passed: s3Passed }
    }
  };
}

/**
 * Utility function to show validation errors dynamically
 * @param {HTMLElement} inputElement 
 * @param {boolean} isValid 
 */
function toggleInputValidationError(inputElement, isValid) {
  const formGroup = inputElement.closest('.form-group');
  if (isValid) {
    formGroup.classList.remove('is-invalid');
  } else {
    formGroup.classList.add('is-invalid');
  }
}

/**
 * Performs custom count-up animation for numbers
 * @param {HTMLElement} element 
 * @param {number} targetValue 
 * @param {string} suffix 
 * @param {boolean} isFloat 
 */
function animateValue(element, targetValue, suffix = '', isFloat = false) {
  let startTimestamp = null;
  const duration = 600; // Animation duration in milliseconds
  
  function step(timestamp) {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const currentValue = progress * targetValue;
    
    if (isFloat) {
      element.textContent = currentValue.toFixed(1) + suffix;
    } else {
      element.textContent = Math.floor(currentValue) + suffix;
    }
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      if (isFloat) {
        element.textContent = targetValue.toFixed(1) + suffix;
      } else {
        element.textContent = targetValue + suffix;
      }
    }
  }
  
  window.requestAnimationFrame(step);
}

/**
 * Renders report breakdown card on the web interface
 * @param {string} name 
 * @param {number} total 
 * @param {number} percentage 
 * @param {object} evaluation 
 */
function displayResult(name, total, percentage, evaluation) {
  // Hide empty state & show result content
  resultEmpty.classList.add('d-none');
  resultActive.classList.remove('d-none');
  
  // Set student profile avatar character & name
  const trimmedName = name.trim();
  resAvatarChar.textContent = trimmedName.charAt(0).toUpperCase();
  resName.textContent = trimmedName;

  // Set avatar colors based on overall status
  if (evaluation.isPass) {
    resAvatarChar.style.background = 'var(--success-gradient)';
    resAvatarChar.style.boxShadow = '0 4px 10px rgba(16, 185, 129, 0.2)';
  } else {
    resAvatarChar.style.background = 'var(--danger-gradient)';
    resAvatarChar.style.boxShadow = '0 4px 10px rgba(239, 68, 68, 0.2)';
  }

  // Animate metrics
  animateValue(resTotal, total, '');
  animateValue(resPercentage, percentage, '%', true);
  animateValue(progressPercentageLabel, percentage, '%', true);
  
  // Directly set letter grade text (not animated)
  resGrade.textContent = evaluation.letterGrade;
  
  // Smoothly fill the progress indicator bar
  setTimeout(() => {
    resProgressFill.style.width = `${percentage}%`;
    if (evaluation.isPass) {
      resProgressFill.style.background = 'var(--primary-gradient)';
    } else {
      resProgressFill.style.background = 'var(--danger-gradient)';
    }
  }, 50);

  // Generate breakdown report table rows dynamically
  const subjectsData = [
    { key: 'Subject 1', data: evaluation.subjects.s1 },
    { key: 'Subject 2', data: evaluation.subjects.s2 },
    { key: 'Subject 3', data: evaluation.subjects.s3 }
  ];
  
  reportTableBody.innerHTML = ''; // Clear previous contents
  
  subjectsData.forEach(sub => {
    const row = document.createElement('tr');
    
    // Subject Name Cell
    const nameCell = document.createElement('td');
    nameCell.textContent = sub.key;
    row.appendChild(nameCell);
    
    // Score Cell
    const scoreCell = document.createElement('td');
    scoreCell.innerHTML = `<span class="score-emphasis">${sub.data.score}</span> <span class="score-total">/ 100</span>`;
    row.appendChild(scoreCell);
    
    // Status Badge Cell
    const statusCell = document.createElement('td');
    statusCell.className = 'text-right';
    const statusBadge = document.createElement('span');
    if (sub.data.passed) {
      statusBadge.className = 'badge-chip pass';
      statusBadge.textContent = 'Pass';
    } else {
      statusBadge.className = 'badge-chip fail';
      statusBadge.textContent = 'Fail';
    }
    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);
    
    reportTableBody.appendChild(row);
  });

  // Setup pass/fail status containers
  if (evaluation.isPass) {
    // PASS theme updates
    resStatusBox.className = 'status-box status-pass';
    resStatusIcon.className = 'bi bi-check-circle-fill';
    resStatus.textContent = 'Pass';
    
    if (evaluation.letterGrade === 'A+' || evaluation.letterGrade === 'A') {
      resMessage.textContent = `Outstanding! ${trimmedName} has passed with distinction. Keep up this brilliant standard!`;
    } else {
      resMessage.textContent = `Congratulations! ${trimmedName} has successfully passed all academic requirements.`;
    }
  } else {
    // FAIL theme updates
    resStatusBox.className = 'status-box status-fail';
    resStatusIcon.className = 'bi bi-exclamation-circle-fill';
    resStatus.textContent = 'Fail';
    
    // Determine failed subjects list for descriptive feedback
    const failedSubs = [];
    if (!evaluation.subjects.s1.passed) failedSubs.push('Subject 1');
    if (!evaluation.subjects.s2.passed) failedSubs.push('Subject 2');
    if (!evaluation.subjects.s3.passed) failedSubs.push('Subject 3');
    
    if (failedSubs.length > 0) {
      resMessage.textContent = `${trimmedName} did not meet the passing grade of ${SUBJECT_PASS_THRESHOLD} in: ${failedSubs.join(', ')}. Additional review is recommended.`;
    } else {
      resMessage.textContent = `${trimmedName} did not meet the overall pass threshold. Keep practicing, and you will improve next time.`;
    }
  }

  // Scroll details into view on mobile screens
  resultActive.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Event Listeners

// Handle Form Submission
form.addEventListener('submit', function (event) {
  event.preventDefault();

  // Retrieve raw input values
  const nameValue = studentNameInput.value;
  const s1Value = parseFloat(subject1Input.value);
  const s2Value = parseFloat(subject2Input.value);
  const s3Value = parseFloat(subject3Input.value);

  // Perform validation checks
  const isNameValid = isValidName(nameValue);
  const isS1Valid = isValidMarks(s1Value);
  const isS2Valid = isValidMarks(s2Value);
  const isS3Valid = isValidMarks(s3Value);

  // Toggle visual error states
  toggleInputValidationError(studentNameInput, isNameValid);
  toggleInputValidationError(subject1Input, isS1Valid);
  toggleInputValidationError(subject2Input, isS2Valid);
  toggleInputValidationError(subject3Input, isS3Valid);

  // If any input is invalid, stop calculation
  if (!isNameValid || !isS1Valid || !isS2Valid || !isS3Valid) {
    return;
  }

  // Calculations
  const total = calculateTotal(s1Value, s2Value, s3Value);
  const percentage = calculatePercentage(total);
  
  // Advanced Evaluation (nested logic for letters and compartment checking)
  const evaluation = evaluatePerformance(s1Value, s2Value, s3Value, percentage);

  // Output rendering
  displayResult(nameValue, total, percentage, evaluation);
});

// Handle Input Real-time Validation
studentNameInput.addEventListener('input', () => {
  if (studentNameInput.value.trim().length > 0) {
    toggleInputValidationError(studentNameInput, isValidName(studentNameInput.value));
  }
});

subject1Input.addEventListener('input', () => {
  const val = parseFloat(subject1Input.value);
  toggleInputValidationError(subject1Input, isValidMarks(val));
});

subject2Input.addEventListener('input', () => {
  const val = parseFloat(subject2Input.value);
  toggleInputValidationError(subject2Input, isValidMarks(val));
});

subject3Input.addEventListener('input', () => {
  const val = parseFloat(subject3Input.value);
  toggleInputValidationError(subject3Input, isValidMarks(val));
});

// Handle Reset Event
btnReset.addEventListener('click', () => {
  form.reset();

  const formGroups = document.querySelectorAll('.form-group');
  formGroups.forEach(group => group.classList.remove('is-invalid'));

  resultActive.classList.add('d-none');
  resultEmpty.classList.remove('d-none');
  resProgressFill.style.width = '0%';
  reportTableBody.innerHTML = '';
});
