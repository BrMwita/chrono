cat > src/middleware/validation.js << 'EOF'
export const validateRecipeGeneration = (era, region) => {
  const errors = []
  
  const validEras = ['ancient', 'medieval', 'renaissance', 'colonial', 'modern']
  if (!validEras.includes(era)) {
    errors.push(`Invalid era. Must be one of: ${validEras.join(', ')}`)
  }
  
  if (!region || region.trim() === '') {
    errors.push('Region is required')
  }
  
  return errors
}
