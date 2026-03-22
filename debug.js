const { execSync } = require('child_process');
try {
    const result = execSync('npx prisma generate');
    console.log("Success:", result.toString());
} catch (e) {
    console.log("STDOUT:", e.stdout ? e.stdout.toString() : "");
    console.log("STDERR:", e.stderr ? e.stderr.toString() : "");
    console.log("MESSAGE:", e.message);
}
