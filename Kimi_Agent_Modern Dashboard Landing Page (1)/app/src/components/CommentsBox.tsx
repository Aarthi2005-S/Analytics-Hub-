import { ThumbsUp } from 'lucide-react';

interface Comment {
  id: number;
  name: string;
  avatar: string;
  comment: string;
  time: string;
}

const comments: Comment[] = [
  {
    id: 1,
    name: 'Alexandra M.',
    avatar: 'AM',
    comment: 'Great update! The new features are amazing.',
    time: '2h ago',
  },
  {
    id: 2,
    name: 'David K.',
    avatar: 'DK',
    comment: 'Love the new design. Very intuitive!',
    time: '5h ago',
  },
];

export function CommentsBox() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
      <h3 className="text-lg font-semibold text-[#1e3a8a] mb-5">Comments</h3>
      
      <div className="space-y-4">
        {comments.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 p-3 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-all"
          >
            {/* Avatar */}
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              {item.avatar}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-slate-700">{item.name}</p>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
              <p className="text-sm text-slate-500 line-clamp-2">{item.comment}</p>
            </div>

            {/* Like Button */}
            <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-50 transition-colors group">
              <ThumbsUp className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
            </button>
          </div>
        ))}
      </div>

      {/* See More */}
      <button className="w-full mt-4 text-sm text-[#1e3a8a] font-medium hover:underline">
        See all comments
      </button>
    </div>
  );
}
