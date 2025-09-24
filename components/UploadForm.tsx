'use client'

import { useState, useRef } from 'react'
import { uploadMeme } from '@/lib/api'

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (!selectedFile) return

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4']
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Please select a valid image (JPEG, PNG, GIF) or video (MP4) file.')
      return
    }

    // Validate file size (10MB limit)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB.')
      return
    }

    setFile(selectedFile)
    setError(null)

    // Create preview for images
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(selectedFile)
    } else {
      setPreview(null)
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const type = file.type.startsWith('image/') ? 'image' :
                   file.type === 'image/gif' ? 'gif' : 'video'

      await uploadMeme(file, type)
      setSuccess(true)
      setFile(null)
      setPreview(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (err) {
      setError('Failed to upload meme. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setUploading(false)
    }
  }

  const getFileTypeDisplay = (file: File) => {
    if (file.type.startsWith('image/')) {
      return file.type === 'image/gif' ? 'GIF' : 'Image'
    }
    return 'Video'
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-text mb-6 text-center">
        Upload Your Meme
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Input */}
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            Choose File
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/mp4"
            onChange={handleFileSelect}
            className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-text hover:file:bg-primary/80"
            required
          />
          <p className="text-xs text-text/70 mt-1">
            Supported: JPEG, PNG, GIF, MP4 (max 10MB)
          </p>
        </div>

        {/* Preview */}
        {preview && (
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Preview
            </label>
            <div className="relative aspect-video bg-surface rounded-md overflow-hidden">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {file && !preview && (
          <div className="p-4 bg-surface rounded-md">
            <p className="text-text">
              Selected: {file.name} ({getFileTypeDisplay(file)})
            </p>
            <p className="text-xs text-text/70">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-primary/20 border border-primary/30 rounded-md">
            <p className="text-primary text-sm">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="p-3 bg-accent/20 border border-accent/30 rounded-md">
            <p className="text-accent text-sm">
              🎉 Meme uploaded successfully! It will appear in the feed soon.
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!file || uploading}
          className="w-full btn btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-bg"></div>
              <span>Uploading...</span>
            </div>
          ) : (
            'Upload Meme'
          )}
        </button>
      </form>
    </div>
  )
}

