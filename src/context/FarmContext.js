/**
 * FarmContext.js
 * 
 * PURPOSE:
 * - Global state management for farm-related data
 * - Manages fields, crops, tasks, and farm operations
 * - Provides centralized data access to all farm-related screens
 * 
 * CONTENTS:
 * - FarmContext: React Context for farm data
 * - FarmProvider: Provider component with farm state
 * - Fields management (add, update, delete fields)
 * - Tasks management (create, complete, delete tasks)
 * - Crops and irrigation data
 * 
 * IMPORTANT:
 * - Data is fetched from API and cached locally
 * - Automatically refreshes data when user logs in
 * - Persists field data using AsyncStorage for offline access
 * - All farm-related screens should use this context
 */

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const FIELDS_DATA_KEY = '@KrishiVarta:fieldsData';
const TASKS_DATA_KEY = '@KrishiVarta:tasksData';

export const FarmContext = createContext();

export const FarmProvider = ({ children }) => {
  const [fields, setFields] = useState([
    {
      id: '1',
      name: 'North Field',
      cropType: 'Wheat',
      size: 5.2,
      status: 'Good',
      plantingDate: new Date(2025, 10, 15),
      expectedHarvest: new Date(2026, 2, 15),
      coordinates: { latitude: 30.8827, longitude: 75.9430 },
      polygon: [
        { latitude: 30.883067, longitude: 75.942791 }, // Top-left
        { latitude: 30.883038, longitude: 75.943335 }, // Top-middle
        { latitude: 30.882340, longitude: 75.943335 }, // Bottom-middle
        { latitude: 30.882340, longitude: 75.942791 }, // Bottom-left
      ],
    },
    {
      id: '2',
      name: 'South Field',
      cropType: 'Rice',
      size: 3.8,
      status: 'Needs Attention',
      plantingDate: new Date(2025, 9, 20),
      expectedHarvest: new Date(2026, 1, 20),
      coordinates: { latitude: 30.8820, longitude: 75.9430 },
      polygon: [
        { latitude: 30.882340, longitude: 75.942791 }, // Top-left
        { latitude: 30.882340, longitude: 75.943335 }, // Top-middle
        { latitude: 30.881679, longitude: 75.943335 }, // Bottom-middle
        { latitude: 30.881679, longitude: 75.942791 }, // Bottom-left (from screenshot)
      ],
    },
    {
      id: '3',
      name: 'Field C',
      cropType: 'Sugarcane',
      size: 6.5,
      status: 'Excellent',
      plantingDate: new Date(2025, 8, 10),
      expectedHarvest: new Date(2026, 8, 10),
      coordinates: { latitude: 30.8827, longitude: 75.9437 },
      polygon: [
        { latitude: 30.883038, longitude: 75.943335 }, // Top-middle
        { latitude: 30.883038, longitude: 75.943861 }, // Top-right (from screenshot)
        { latitude: 30.882340, longitude: 75.943861 }, // Bottom-right
        { latitude: 30.882340, longitude: 75.943335 }, // Bottom-middle
      ],
    },
    {
      id: '4',
      name: 'Field D',
      cropType: 'Cotton',
      size: 4.0,
      status: 'Good',
      plantingDate: new Date(2025, 5, 15),
      expectedHarvest: new Date(2025, 11, 15),
      coordinates: { latitude: 30.8820, longitude: 75.9437 },
      polygon: [
        { latitude: 30.882340, longitude: 75.943335 }, // Top-middle
        { latitude: 30.882340, longitude: 75.943861 }, // Top-right
        { latitude: 30.881619, longitude: 75.943914 }, // Bottom-right (from screenshot)
        { latitude: 30.881679, longitude: 75.943335 }, // Bottom-middle
      ],
    },
  ]);
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Irrigation Check - North Field',
      priority: 'High',
      completed: false,
      dueDate: new Date(2026, 0, 23),
    },
    {
      id: '2',
      title: 'Apply Fertilizer - South Field',
      priority: 'Medium',
      completed: false,
      dueDate: new Date(2026, 0, 25),
    },
    {
      id: '3',
      title: 'Pest Inspection',
      priority: 'Low',
      completed: false,
      dueDate: new Date(2026, 0, 28),
    },
  ]);
  const [isLoadingFields, setIsLoadingFields] = useState(false);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);

  /**
   * Load farm data on mount
   */
  useEffect(() => {
    loadFarmData();
  }, []);

  /**
   * Loads all farm data from API and local storage
   */
  const loadFarmData = async () => {
    await Promise.all([loadFields(), loadTasks()]);
  };

  /**
   * Loads field data from local storage
   */
  const loadFields = async () => {
    try {
      setIsLoadingFields(true);
      const cachedData = await AsyncStorage.getItem(FIELDS_DATA_KEY);
      if (cachedData) {
        setFields(JSON.parse(cachedData));
      }
    } catch (error) {
      console.error('Error loading fields:', error);
    } finally {
      setIsLoadingFields(false);
    }
  };

  /**
   * Loads tasks data from local storage
   */
  const loadTasks = async () => {
    try {
      setIsLoadingTasks(true);
      const cachedData = await AsyncStorage.getItem(TASKS_DATA_KEY);
      if (cachedData) {
        setTasks(JSON.parse(cachedData));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setIsLoadingTasks(false);
    }
  };

  /**
   * Adds a new field
   * @param {Object} fieldData - Field information (name, crop, size, location)
   */
  const addField = async (fieldData) => {
    try {
      const newField = {
        id: Date.now().toString(),
        ...fieldData,
      };
      const updatedFields = [...fields, newField];
      setFields(updatedFields);
      await AsyncStorage.setItem(FIELDS_DATA_KEY, JSON.stringify(updatedFields));
      return { success: true };
    } catch (error) {
      console.error('Error adding field:', error);
      return { success: false, message: 'Failed to add field' };
    }
  };

  /**
   * Updates an existing field
   * @param {string} fieldId - Field ID
   * @param {Object} updatedData - Updated field information
   */
  const updateField = async (fieldId, updatedData) => {
    try {
      const updatedFields = fields.map(field =>
        field.id === fieldId ? { ...field, ...updatedData } : field
      );
      setFields(updatedFields);
      await AsyncStorage.setItem(FIELDS_DATA_KEY, JSON.stringify(updatedFields));
      return { success: true };
    } catch (error) {
      console.error('Error updating field:', error);
      return { success: false, message: 'Failed to update field' };
    }
  };

  /**
   * Deletes a field
   * @param {string} fieldId - Field ID to delete
   */
  const deleteField = async (fieldId) => {
    try {
      const updatedFields = fields.filter(field => field.id !== fieldId);
      setFields(updatedFields);
      await AsyncStorage.setItem(FIELDS_DATA_KEY, JSON.stringify(updatedFields));
      return { success: true };
    } catch (error) {
      console.error('Error deleting field:', error);
      return { success: false, message: 'Failed to delete field' };
    }
  };

  /**
   * Adds a new task
   * @param {Object} taskData - Task information (title, priority, due date, field)
   */
  const addTask = async (taskData) => {
    try {
      const newTask = {
        id: Date.now().toString(),
        completed: false,
        ...taskData,
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      await AsyncStorage.setItem(TASKS_DATA_KEY, JSON.stringify(updatedTasks));
      return { success: true };
    } catch (error) {
      console.error('Error adding task:', error);
      return { success: false, message: 'Failed to add task' };
    }
  };

  /**
   * Marks a task as completed
   * @param {string} taskId - Task ID
   */
  const completeTask = async (taskId) => {
    try {
      const updatedTasks = tasks.map(task =>
        task.id === taskId ? { ...task, completed: true } : task
      );
      setTasks(updatedTasks);
      await AsyncStorage.setItem(TASKS_DATA_KEY, JSON.stringify(updatedTasks));
      return { success: true };
    } catch (error) {
      console.error('Error completing task:', error);
      return { success: false, message: 'Failed to complete task' };
    }
  };

  const value = {
    fields,
    tasks,
    isLoadingFields,
    isLoadingTasks,
    loadFarmData,
    loadFields,
    loadTasks,
    addField,
    updateField,
    deleteField,
    addTask,
    completeTask,
  };

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
};
