import { useState } from 'react';
import { Plus, Star, X, CheckCircle } from 'lucide-react';

export default function EventsPage() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Corporate Retreat 2026",
      vendor: "Lumina Photography",
      status: "Active",
      date: "Oct 15, 2026",
      rated: false
    },
    {
      id: 2,
      title: "Annual Tech Conference",
      vendor: "The Grand Emerald Venue",
      status: "Completed",
      date: "Feb 20, 2026",
      rated: false
    },
    {
      id: 3,
      title: "Product Launch Party",
      vendor: "Gourmet Delights",
      status: "Completed",
      date: "Jan 10, 2026",
      rated: true
    }
  ]);

  const openRatingModal = (task) => {
    setSelectedTask(task);
    setRating(0);
    setReviewText('');
  };

  const closeRatingModal = () => {
    setSelectedTask(null);
  };

  const handleRatingSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return;

    // Mark task as rated
    setTasks(tasks.map(t => t.id === selectedTask.id ? { ...t, rated: true } : t));
    closeRatingModal();
  };

  return (
    <>
      <div className="os-events-header">
        <h1 className="os-page-title" style={{ marginBottom: 0 }}>
          Events Management
        </h1>
        <button className="os-create-event-btn">
          <Plus size={16} />
          <span>Create Event</span>
        </button>
      </div>

      <div className="os-panel" style={{ marginBottom: '24px' }}>
        <h3 className="os-panel-title">Active Events</h3>
        <p className="os-panel-subtitle">Manage your currently live and upcoming events.</p>

        <div className="task-list">
          {tasks.filter(t => t.status === "Active").map(task => (
            <div key={task.id} className="task-card">
              <div className="task-info">
                <h4>{task.title}</h4>
                <p>Vendor: {task.vendor} • Date: {task.date}</p>
              </div>
              <div className="task-status">
                <span className="status-badge active">In Progress</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="os-panel">
        <h3 className="os-panel-title">Completed Tasks</h3>
        <p className="os-panel-subtitle">Review your past events and rate the vendors.</p>

        <div className="task-list">
          {tasks.filter(t => t.status === "Completed").map(task => (
            <div key={task.id} className="task-card">
              <div className="task-info">
                <h4>{task.title}</h4>
                <p>Vendor: {task.vendor} • Date: {task.date}</p>
              </div>
              <div className="task-actions">
                {task.rated ? (
                  <span className="status-badge success" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Rated
                  </span>
                ) : (
                  <button className="rate-vendor-btn" onClick={() => openRatingModal(task)} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={14} /> Rate Vendor
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rating Modal */}
      {selectedTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ background: '#18181b', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '24px', borderRadius: '16px', position: 'relative', width: '100%', maxWidth: '400px' }}>
            <button className="modal-close" onClick={closeRatingModal} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}>
              <X size={20} />
            </button>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>Rate {selectedTask.vendor}</h2>
            <p style={{ fontSize: '0.875rem', color: '#a1a1aa', marginBottom: '24px' }}>For task: {selectedTask.title}</p>

            <form onSubmit={handleRatingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                {[...Array(5)].map((_, index) => {
                  const starValue = index + 1;
                  return (
                    <button
                      type="button"
                      key={starValue}
                      className={`star-btn ${starValue <= (hover || rating) ? 'active' : ''}`}
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHover(starValue)}
                      onMouseLeave={() => setHover(0)}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      <Star
                        size={32}
                        fill={starValue <= (hover || rating) ? "#fbbf24" : "transparent"}
                        color={starValue <= (hover || rating) ? "#fbbf24" : "#94a3b8"}
                      />
                    </button>
                  );
                })}
              </div>
              <textarea
                className="os-form-input"
                placeholder="Leave a review for this vendor to help others..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
              />
              <button
                type="submit"
                className="os-create-event-btn"
                disabled={rating === 0}
                style={{ justifyContent: 'center', width: '100%', opacity: rating === 0 ? 0.5 : 1 }}
              >
                Submit Rating
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
