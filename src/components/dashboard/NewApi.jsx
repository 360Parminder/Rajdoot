import React, { useState } from 'react';
import { AddSquareIcon, Loading02Icon } from 'hugeicons-react';
import useApi from '../../hooks/useApi';
import useMessageCard from '../../hooks/useMessageCard';
import { AnimatePresence, motion } from 'framer-motion';
import MessageCard from '../Card/MessageCard';
import { cn } from "../../lib/utils";

const NewApi = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const { post, loading } = useApi();
  const { message: messageCard, showMessage, setMessage: setMessageState } = useMessageCard();
  const createApi = async (e) => {
    e.preventDefault();
    try {
      const response = await post("/api-keys/create-api-key", { name, description });
      showMessage("Success", "API Key created successfully", "success");
      setName('');
      setDescription('');
    } catch (error) {
      showMessage("Error", error.message, "error");
    }
  };

  return (
    <div className={cn('p-6', 'bg-white', 'dark:bg-[#070c18]', 'text-slate-900', 'dark:text-slate-100', 'min-h-full', 'transition-colors', 'rounded-2xl')}>
      <AnimatePresence>
        {messageCard && (
          <MessageCard
            title={messageCard.title}
            message={messageCard.message}
            type={messageCard.type}
            onClose={() => setMessageState(null)}
          />
        )}
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className={cn('text-3xl', 'font-bold', 'text-slate-900', 'dark:text-slate-100', 'mb-2')}>
          Create New API
        </h1>
        <p className={cn('text-slate-500', 'dark:text-slate-400', 'max-w-2xl')}>
          Set up a new API endpoint for your application. Provide a name and description to get started.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        onSubmit={createApi}
        className={cn('bg-slate-50/70', 'dark:bg-[#0a1122]', 'backdrop-blur-sm', 'border', 'border-slate-200', 'dark:border-slate-800/80', 'rounded-2xl', 'p-6', 'shadow-xs')}
      >
        <div className="space-y-6">
          <div>
            <label className={cn('block', 'text-sm', 'font-medium', 'text-slate-800', 'dark:text-slate-200', 'mb-2')}>
              API Name
              <span className={cn('text-red-500', 'dark:text-red-400', 'ml-1')}>*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={cn('w-full', 'bg-slate-100', 'dark:bg-slate-800', 'border', 'border-slate-200', 'dark:border-slate-700', 'rounded-xl', 'py-2.5', 'px-4', 'text-slate-900', 'dark:text-slate-100', 'focus:outline-none', 'focus:ring-2', 'focus:ring-sky-500/50', 'focus:border-sky-500/30', 'transition-all')}
              placeholder="e.g., User Authentication API"
              required
            />
            <p className={cn('mt-1', 'text-xs', 'text-slate-500', 'dark:text-slate-400')}>
              Choose a descriptive name for your API (3-50 characters)
            </p>
          </div>

          <div>
            <label className={cn('block', 'text-sm', 'font-medium', 'text-slate-800', 'dark:text-slate-200', 'mb-2')}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn('w-full', 'bg-slate-100', 'dark:bg-slate-800', 'border', 'border-slate-200', 'dark:border-slate-700', 'rounded-xl', 'py-2.5', 'px-4', 'text-slate-900', 'dark:text-slate-100', 'focus:outline-none', 'focus:ring-2', 'focus:ring-sky-500/50', 'focus:border-sky-500/30', 'transition-all', 'min-h-[120px]')}
              placeholder="Describe what this API endpoint does..."
              rows={4}
            />
            <p className={cn('mt-1', 'text-xs', 'text-slate-500', 'dark:text-slate-400')}>
              Optional but recommended for better documentation
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="pt-2"
          >
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className={cn('w-full', 'flex', 'items-center', 'justify-center', 'gap-2', 'py-3', 'px-6', 'rounded-xl', 'text-white', 'font-medium', 'transition-all', 'bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 shadow-md shadow-sky-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer')}
            >
              {loading ? (
                <>
                  <Loading02Icon className={cn('w-5', 'h-5', 'animate-spin')} />
                  <span>Creating API...</span>
                </>
              ) : (
                <>
                  <AddSquareIcon className={cn('w-5', 'h-5')} />
                  <span>Create API</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </motion.form>
    </div>
  );
};

export default NewApi;