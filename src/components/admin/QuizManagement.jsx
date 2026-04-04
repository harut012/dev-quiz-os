import React, { useState } from 'react';

const QuizManagement = ({ questions, onUpdate }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: ''
  });

  const handleAddQuestion = (e) => {
    e.preventDefault();
    const questionWithId = {
      ...newQuestion,
      id: Math.max(0, ...questions.map(q => q.id)) + 1
    };
    onUpdate([...questions, questionWithId]);
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: ''
    });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    onUpdate(questions.filter(q => q.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Question Matrix</h3>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary !py-2.5 !px-5 text-sm"
        >
          {showAddForm ? 'Cancel Entry' : 'Inject Question'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddQuestion} className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">Question Text</label>
              <textarea 
                required
                value={newQuestion.question}
                onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                className="form-input min-h-[100px] resize-none"
                placeholder="What is the velocity of an unladen swallow?"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {newQuestion.options.map((opt, i) => (
                <div key={i}>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">Option {i + 1}</label>
                  <input 
                    type="text"
                    required
                    value={opt}
                    onChange={(e) => {
                      const newOpts = [...newQuestion.options];
                      newOpts[i] = e.target.value;
                      setNewQuestion({...newQuestion, options: newOpts});
                    }}
                    className="form-input"
                    placeholder={`Answer variant ${i + 1}`}
                  />
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">Correct Index (0-3)</label>
                <select 
                  value={newQuestion.correctAnswer}
                  onChange={(e) => setNewQuestion({...newQuestion, correctAnswer: parseInt(e.target.value)})}
                  className="form-input appearance-none bg-indigo-600/10"
                >
                  {[0, 1, 2, 3].map(i => <option key={i} value={i} className="bg-gray-900">Option {i + 1}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-white/30 mb-2 ml-1">Explanation</label>
                <input 
                  type="text"
                  required
                  value={newQuestion.explanation}
                  onChange={(e) => setNewQuestion({...newQuestion, explanation: e.target.value})}
                  className="form-input"
                  placeholder="The swallow must be European or African..."
                />
              </div>
            </div>
          </div>
          
          <button type="submit" className="btn-primary w-full shadow-indigo-500/10">
            Commit to Database
          </button>
        </form>
      )}

      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start justify-between group hover:bg-white/10 transition-all">
            <div className="space-y-2 pr-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded border border-indigo-400/20">ID: {q.id}</span>
                <p className="text-sm font-bold leading-relaxed">{q.question}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt, i) => (
                  <span key={i} className={`text-[10px] px-2 py-1 rounded-lg border ${i === q.correctAnswer ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-white/5 border-white/10 text-white/30'}`}>
                    {opt}
                  </span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => handleDelete(q.id)}
              className="p-2 rounded-xl text-red-400/40 hover:text-red-400 hover:bg-red-400/10 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizManagement;
