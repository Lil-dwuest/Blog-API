const validateEnv = () => {
  const requiredVariables = [
    "PORT",
    "MONGODB_URI",
    "JWT_SECRET"
  ];

  const missingVariables = requiredVariables.filter(
    (variable) => !process.env[variable]
  );

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing environment variables: ${missingVariables.join(", ")}`
    );
  }

  console.log("Environment variables set successfully");
};

module.exports = validateEnv;