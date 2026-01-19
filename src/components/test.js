import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  IconButton,
  Divider,
  TextField,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Button
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { motion, AnimatePresence } from "framer-motion";
import {
  getTodos,
  createTodo,
  deleteTodo,
  toggleTodo
} from "../services/customerApi";

export default function TodoPanel({ open, onClose }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(false);

  // Load todos when panel opens
  useEffect(() => {
    if (open) {
      loadTodos();
    }
  }, [open]);

  const loadTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data || []);
    } catch (error) {
      console.error("Failed to load todos:", error);
      setTodos([]);
    }
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    
    const todoText = newTodo.trim();
    setNewTodo("");
    
    try {
      // Create todo via API
      const createdTodo = await createTodo(todoText);
      setTodos(prev => [...prev, createdTodo]);
    } catch (error) {
      console.error("Failed to add todo:", error);
      // Fallback: Add locally if API fails
      setTodos(prev => [...prev, { 
        id: Date.now(), 
        title: todoText, 
        completed: false 
      }]);
    }
  };

  const removeTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
      // Fallback: Remove locally if API fails
      setTodos(prev => prev.filter(todo => todo.id !== id));
    }
  };

  const handleToggleTodo = async (id, currentCompleted) => {
    const newCompleted = !currentCompleted;
    
    try {
      await toggleTodo(id, newCompleted);
      setTodos(prev =>
        prev.map(todo =>
          todo.id === id ? { ...todo, completed: newCompleted } : todo
        )
      );
    } catch (error) {
      console.error("Failed to toggle todo:", error);
      // Fallback: Toggle locally if API fails
      setTodos(prev =>
        prev.map(todo =>
          todo.id === id ? { ...todo, completed: newCompleted } : todo
        )
      );
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 100 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: 100 }}
      transition={{ 
        type: "spring",
        damping: 20,
        stiffness: 300,
        mass: 0.5
      }}
      style={{ 
        transformOrigin: "right center",
        overflow: "hidden"
      }}
    >
      <Box
        sx={{
          position: "fixed",
          right: 24,
          top: "20%",
          width: 280,
          background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          zIndex: 1400,
          p: 1.5,
          border: "1px solid rgba(0,0,0,0.08)",
          overflow: "hidden",
          "&:hover": {
            boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
            transform: "translateX(-4px)",
            transition: "all 0.3s ease"
          },
          transition: "all 0.3s ease"
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
            <Typography 
              sx={{ 
                fontSize: "1rem",
                background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 800
              }}
            >
              TODO LIST
            </Typography>
            <motion.div
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton 
                size="small" 
                onClick={onClose}
                sx={{
                  background: "linear-gradient(45deg, #FF416C 30%, #FF4B2B 90%)",
                  color: "white",
                  width: 28,
                  height: 28
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </motion.div>
          </Box>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Divider 
              sx={{ 
                my: 1,
                background: "linear-gradient(to right, transparent, #2196F3, transparent)",
                height: 2
              }} 
            />
          </motion.div>
        </motion.div>

        {/* Add Todo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Box sx={{ display: "flex", gap: 0.5, mb: 2 }}>
            <TextField
              size="small"
              placeholder="Add task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={handleKeyPress}
              fullWidth
              // disabled={loading}
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: "0.85rem",
                  "&:hover fieldset": { borderColor: "#2196F3" },
                  "&.Mui-focused fieldset": {
                    borderColor: "#2196F3",
                    boxShadow: "0 0 0 2px rgba(33, 150, 243, 0.1)"
                  }
                }
              }}
            />
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button 
                variant="contained" 
                onClick={addTodo}
                disabled={loading || !newTodo.trim()}
                sx={{
                  background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                  minWidth: "auto",
                  px: 1.5,
                  py: 0.5,
                  fontSize: "0.75rem",
                  // "&:disabled": {
                  //   opacity: 0.5
                  // }
                }}
              >
                <AddIcon fontSize="small" />
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        {/* Todo List - Show 4 items, scroll for more */}
        <Box sx={{ 
          maxHeight: 220,
          overflowY: "auto",
          overflowX: "hidden",
          "&::-webkit-scrollbar": {
            width: "4px",
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(33, 150, 243, 0.3)",
            borderRadius: "2px",
            "&:hover": {
              background: "rgba(33, 150, 243, 0.5)",
            }
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "rgba(33, 150, 243, 0.5)",
          }
        }}>
          <AnimatePresence>
            {todos.map((todo, index) => (
              <motion.div
                key={todo.id}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  delay: index * 0.03
                }}
                layout
              >
                <ListItem
                  sx={{
                    mb: 0.5,
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                    background: index % 2 === 0 ? "rgba(33, 150, 243, 0.03)" : "transparent",
                    minHeight: 36,
                    "&:hover": {
                      background: "rgba(33, 150, 243, 0.08)",
                      transform: "translateX(2px)",
                    },
                    transition: "all 0.2s ease"
                  }}
                  secondaryAction={
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <IconButton 
                        edge="end" 
                        onClick={() => removeTodo(todo.id)}
                        size="small"
                        disabled={loading}
                        sx={{ 
                          width: 24, 
                          height: 24,
                          "&:disabled": {
                            opacity: 0.5
                          }
                        }}
                      >
                        <DeleteIcon sx={{ fontSize: "0.9rem", color: "#f44336" }} />
                      </IconButton>
                    </motion.div>
                  }
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Checkbox 
                      size="small" 
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo.id, todo.completed)}
                      disabled={loading}
                      sx={{
                        color: "#2196F3",
                        padding: 0.5,
                        "&.Mui-checked": { color: "#4CAF50" },
                        "&:disabled": {
                          opacity: 0.5
                        }
                      }}
                    />
                  </motion.div>
                  <ListItemText 
                    primary={todo.title} 
                    sx={{
                      ml: 0.5,
                      "& .MuiListItemText-primary": {
                        fontSize: "0.85rem",
                        fontWeight: todo.completed ? 400 : 500,
                        color: todo.completed ? "#4CAF50" : "text.primary",
                        textDecoration: todo.completed ? "line-through" : "none",
                        opacity: todo.completed ? 0.7 : 1
                      }
                    }}
                  />
                </ListItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </Box>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Box sx={{ 
            mt: 1.5, 
            pt: 1, 
            borderTop: "1px solid rgba(0,0,0,0.06)",
            textAlign: "center" 
          }}>
            <Typography 
              variant="caption" 
              sx={{ 
                color: "text.secondary",
                fontSize: "0.7rem",
                fontWeight: 500
              }}
            >
              {todos.length} tasks • {todos.filter(t => t.completed).length} completed
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </motion.div>
  );
}