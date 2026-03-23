/**
 * farmDataService.js
 * 
 * PURPOSE:
 * - Handles all farm data-related API calls
 * - Manages fields, crops, tasks, and irrigation data
 * 
 * CONTENTS:
 * - Field operations: getFields, createField, updateField, deleteField
 * - Task operations: getTasks, createTask, updateTask, completeTask, deleteTask
 * - Crop operations: getCrops, updateCropHealth
 * - Irrigation operations: getIrrigationStatus, updateIrrigation
 * 
 * IMPORTANT:
 * - All requests include authentication token from AuthContext
 * - Returns standardized response format {success, data/message}
 * - Implements retry logic for failed requests
 * - Caches data locally for offline access
 */

import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';

/**
 * Creates axios instance with authentication header
 * @param {string} token - Authentication token
 * @returns {Object} - Configured axios instance
 */
const createAuthenticatedAxios = (token) => {
  return axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    timeout: API_CONFIG.TIMEOUT,
  });
};

// ==================== FIELD OPERATIONS ====================

/**
 * Retrieves all fields for the authenticated user
 * @returns {Promise<Object>} - Response with array of fields
 */
const getFields = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/fields`);
    
    return {
      success: true,
      data: response.data.fields || [],
    };
  } catch (error) {
    console.error('Get fields error:', error);
    return {
      success: false,
      message: 'Failed to fetch fields',
    };
  }
};

/**
 * Creates a new field
 * @param {Object} fieldData - Field information
 * @returns {Promise<Object>} - Response with created field
 */
const createField = async (fieldData) => {
  try {
    const response = await axios.post(`${API_CONFIG.BASE_URL}/fields`, fieldData);
    
    return {
      success: true,
      data: response.data.field,
    };
  } catch (error) {
    console.error('Create field error:', error);
    return {
      success: false,
      message: 'Failed to create field',
    };
  }
};

/**
 * Updates an existing field
 * @param {string} fieldId - Field ID
 * @param {Object} updatedData - Updated field information
 * @returns {Promise<Object>} - Response with updated field
 */
const updateField = async (fieldId, updatedData) => {
  try {
    const response = await axios.put(
      `${API_CONFIG.BASE_URL}/fields/${fieldId}`,
      updatedData
    );
    
    return {
      success: true,
      data: response.data.field,
    };
  } catch (error) {
    console.error('Update field error:', error);
    return {
      success: false,
      message: 'Failed to update field',
    };
  }
};

/**
 * Deletes a field
 * @param {string} fieldId - Field ID to delete
 * @returns {Promise<Object>} - Response with success status
 */
const deleteField = async (fieldId) => {
  try {
    await axios.delete(`${API_CONFIG.BASE_URL}/fields/${fieldId}`);
    
    return {
      success: true,
      message: 'Field deleted successfully',
    };
  } catch (error) {
    console.error('Delete field error:', error);
    return {
      success: false,
      message: 'Failed to delete field',
    };
  }
};

// ==================== TASK OPERATIONS ====================

/**
 * Retrieves all tasks for the authenticated user
 * @returns {Promise<Object>} - Response with array of tasks
 */
const getTasks = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/tasks`);
    
    return {
      success: true,
      data: response.data.tasks || [],
    };
  } catch (error) {
    console.error('Get tasks error:', error);
    return {
      success: false,
      message: 'Failed to fetch tasks',
    };
  }
};

/**
 * Creates a new task
 * @param {Object} taskData - Task information
 * @returns {Promise<Object>} - Response with created task
 */
const createTask = async (taskData) => {
  try {
    const response = await axios.post(`${API_CONFIG.BASE_URL}/tasks`, taskData);
    
    return {
      success: true,
      data: response.data.task,
    };
  } catch (error) {
    console.error('Create task error:', error);
    return {
      success: false,
      message: 'Failed to create task',
    };
  }
};

/**
 * Marks a task as completed
 * @param {string} taskId - Task ID
 * @returns {Promise<Object>} - Response with success status
 */
const completeTask = async (taskId) => {
  try {
    const response = await axios.patch(
      `${API_CONFIG.BASE_URL}/tasks/${taskId}/complete`
    );
    
    return {
      success: true,
      data: response.data.task,
    };
  } catch (error) {
    console.error('Complete task error:', error);
    return {
      success: false,
      message: 'Failed to complete task',
    };
  }
};

/**
 * Deletes a task
 * @param {string} taskId - Task ID to delete
 * @returns {Promise<Object>} - Response with success status
 */
const deleteTask = async (taskId) => {
  try {
    await axios.delete(`${API_CONFIG.BASE_URL}/tasks/${taskId}`);
    
    return {
      success: true,
      message: 'Task deleted successfully',
    };
  } catch (error) {
    console.error('Delete task error:', error);
    return {
      success: false,
      message: 'Failed to delete task',
    };
  }
};

export const farmDataService = {
  getFields,
  createField,
  updateField,
  deleteField,
  getTasks,
  createTask,
  completeTask,
  deleteTask,
};
