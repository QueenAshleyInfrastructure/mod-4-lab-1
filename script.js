// TASK 1: Flexible String Manipulation
function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input";
  }

  const formattedFirst =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  const formattedLast =
    lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();

  return `${formattedLast}, ${formattedFirst}`;
}

// TASK 2: Mathematical Operations
function calculateTotalCost(price, quantity, taxRate) {
  if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number"
  ) {
    return "Invalid input";
  }

  return price * quantity * (1 + taxRate);
}

// TASK 3: Conditional Logic
function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return "Eligible";
  } else if (age > 18 && !isEmployed) {
    return "Conditionally eligible";
  } else {
    return "Not eligible";
  }
}

// TASK 4: Refactoring for Reusability
function calculateTotalCostWithDiscount(price, quantity, taxRate, discount = 0) {
  if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number" ||
    typeof discount !== "number"
  ) {
    return "Invalid input";
  }

  const subtotal = price * quantity - discount;
  return subtotal * (1 + taxRate);
}

// TEST CALLS
console.log(formatFullName("john", "doe"));
console.log(calculateTotalCost(10, 2, 0.07));
console.log(checkEligibility(22, true));
console.log(calculateTotalCostWithDiscount(10, 2, 0.07, 5));
