cat > src/middleware/auth.js << 'EOF'
export const verifyToken = (token) => {
  return new Promise((resolve) => {
    // Mock verification for development
    resolve({
      userId: 'mock-user-id',
      username: 'demo-user'
    })
  })
}

export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    req.user = null
    return next()
  }
  
  verifyToken(token)
    .then(user => {
      req.user = user
      next()
    })
    .catch(() => {
      req.user = null
      next()
    })
}
