import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Load environment variables
dotenv.config();

const app = express();

// ==========================================
// DATABASE CONNECTION
// ==========================================

// Connect to MongoDB
const connectToDatabase = async () => {
  try {
    const mongoose = await import('mongoose');
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/secureapp';
    await mongoose.default.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('📊 MongoDB connected successfully');
  } catch (error) {
    console.log('💡 Database not available - security features work independently');
  }
};
connectToDatabase();

// ==========================================
// SECURITY MIDDLEWARE
// ==========================================

// SSL Security Headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

// Additional security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// CORS protection
app.use(cors({ 
  origin: 'http://localhost:3000',
  credentials: true
}));

// Body parser - MUST come before SQL injection protection
app.use(express.json({ limit: '10kb' }));

// SQL injection protection - FIXED VERSION
app.use((req, res, next) => {
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|EXEC)\b)/i,
    /(\b(OR|AND)\s+['\d\s]+\s*[=<>])/i,
    /(--|\/\*|\*\/|;)/,
  ];

  const checkForSQL = (data) => {
    for (let key in data) {
      if (typeof data[key] === 'string') {
        for (let pattern of sqlPatterns) {
          if (pattern.test(data[key])) {
            console.log(`🚨 BLOCKED SQL Injection: ${data[key]}`);
            return res.status(400).json({ 
              error: 'Security violation - SQL injection detected',
              message: 'Malicious input blocked by security system'
            });
          }
        }
      }
    }
    return false;
  };

  // Check request data and STOP if blocked
  if (req.body) {
    const blocked = checkForSQL(req.body);
    if (blocked) return; // Stop request processing
  }
  
  if (req.query) {
    const blocked = checkForSQL(req.query);
    if (blocked) return; // Stop request processing
  }

  next();
});

// XSS protection
app.use((req, res, next) => {
  const sanitizeInput = (data) => {
    for (let key in data) {
      if (typeof data[key] === 'string') {
        data[key] = data[key]
          .replace(/[<>]/g, '')
          .replace(/javascript:/gi, '')
          .replace(/on\w+=/gi, '')
          .trim();
      }
    }
  };
  if (req.body) sanitizeInput(req.body);
  next();
});

// Rate limiting
const createRateLimit = (windowMs, max, message) => rateLimit({
  windowMs,
  max,
  message: { error: message },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/auth/login', createRateLimit(15 * 60 * 1000, 5, 'Too many login attempts'));
app.use('/api/auth/register', createRateLimit(60 * 60 * 1000, 3, 'Too many registration attempts'));
app.use('/api/', createRateLimit(15 * 60 * 1000, 100, 'Too many requests'));

// ==========================================
// APPLICATION ROUTES
// ==========================================

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Server secured and running',
    security: 'All protection layers active',
    features: [
      'SSL Security Headers',
      'Rate Limiting', 
      'SQL Injection Protection',
      'XSS Protection',
      'CORS Protection',
      'Request Size Limits'
    ]
  });
});

// SQL injection test
app.post('/api/test-sql', (req, res) => {
  res.json({ 
    message: 'SQL injection protection working',
    note: 'Malicious SQL would be blocked',
    yourData: req.body
  });
});

// Security features test
app.post('/api/test-security', (req, res) => {
  res.json({ 
    message: 'Security features working',
    receivedData: req.body,
    security: 'Input sanitized and checked'
  });
});

// Security headers test
app.get('/api/security-headers', (req, res) => {
  res.json({ 
    security_headers: {
      'Content-Security-Policy': 'active',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY', 
      'X-XSS-Protection': '1; mode=block'
    }
  });
});

// Rate limit test
app.get('/api/test-rate-limit', (req, res) => {
  res.json({ 
    message: 'Rate limiting test endpoint'
  });
});

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  res.json({ 
    message: 'Registration endpoint',
    security: 'Rate limiting applied'
  });
});

app.post('/api/auth/login', async (req, res) => {
  res.json({ 
    message: 'Login endpoint', 
    security: 'Rate limiting applied'
  });
});

// ==========================================
// SERVER STARTUP
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🔒 Security Features Active:`);
  console.log(`   ✓ SSL Security Headers`);
  console.log(`   ✓ SQL Injection Protection`);
  console.log(`   ✓ XSS Protection`);
  console.log(`   ✓ Rate Limiting`);
  console.log(`   ✓ CORS Protection`);
  console.log(`   ✓ Request Size Limits`);
  console.log(`🌐 Test: http://localhost:${PORT}/api/test`);
});