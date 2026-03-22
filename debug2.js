const { execSync } = require('child_process');
const fs = require('fs');
try {
    const result = execSync('npx prisma generate');
    fs.writeFileSync('out.json', JSON.stringify({ success: true, result: result.toString() }));
} catch (e) {
    fs.writeFileSync('out.json', JSON.stringify({
        success: false,
        stdout: e.stdout ? e.stdout.toString() : "",
        stderr: e.stderr ? e.stderr.toString() : "",
        message: e.message
    }));
}
