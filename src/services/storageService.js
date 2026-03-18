// Firebase Storage Service - File upload operations
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '../config/firebase';

/**
 * Upload file to Firebase Storage
 * @param {File} file - File to upload
 * @param {string} path - Storage path
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export const uploadFile = async (file, path) => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const url = await getDownloadURL(snapshot.ref);
    return { success: true, url };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Upload profile image
 * @param {File} file - Image file
 * @param {string} userId - User ID
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export const uploadProfileImage = async (file, userId) => {
  const path = `profiles/${userId}/${Date.now()}_${file.name}`;
  return uploadFile(file, path);
};

/**
 * Upload VIP token image
 * @param {Blob} blob - Image blob
 * @param {string} tokenId - Token ID
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export const uploadTokenImage = async (blob, tokenId) => {
  const path = `tokens/${tokenId}.png`;
  return uploadFile(blob, path);
};

/**
 * Delete file from Firebase Storage
 * @param {string} url - File URL to delete
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const deleteFile = async (url) => {
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting file:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get file download URL
 * @param {string} path - Storage path
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
export const getFileURL = async (path) => {
  try {
    const storageRef = ref(storage, path);
    const url = await getDownloadURL(storageRef);
    return { success: true, url };
  } catch (error) {
    console.error('Error getting file URL:', error);
    return { success: false, error: error.message };
  }
};
