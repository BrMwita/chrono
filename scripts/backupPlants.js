// Script to backup plant data
import { query } from '../backend/src/config/database.js'
import fs from 'fs'
import path from 'path'

async function backupPlants() {
  console.log('💾 Backing up plant data...')
  
  try {
    // Get all plants
    const result = await query(
      `SELECT p.*, u.username, u.email
       FROM plants p
       JOIN users u ON p.user_id = u.id`
    )
    
    const backupData = {
      timestamp: new Date().toISOString(),
      count: result.rows.length,
      plants: result.rows
    }
    
    // Create backups directory if it doesn't exist
    const backupsDir = path.join(__dirname, '../backups')
    if (!fs.existsSync(backupsDir)) {
      fs.mkdirSync(backupsDir, { recursive: true })
    }
    
    // Save backup file
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const backupFile = path.join(backupsDir, `plants-backup-${timestamp}.json`)
    
    fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2))
    
    console.log(`✅ Plant backup saved to ${backupFile}`)
    console.log(`📊 Backed up ${result.rows.length} plants`)
    
    // Clean up old backups (keep last 10)
    const files = fs.readdirSync(backupsDir)
      .filter(file => file.startsWith('plants-backup-'))
      .sort()
      .reverse()
    
    if (files.length > 10) {
      const toDelete = files.slice(10)
      toDelete.forEach(file => {
        fs.unlinkSync(path.join(backupsDir, file))
        console.log(`🗑️  Deleted old backup: ${file}`)
      })
    }
    
  } catch (error) {
    console.error('❌ Error backing up plants:', error)
  }
}

backupPlants()
