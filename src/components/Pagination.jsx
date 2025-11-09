import React from "react";

export default function Pagination({ onPrev, onNext, page, hasPrev, hasNext }) {
  return (
    <div className="pagination">
      <button className="btn" onClick={onPrev} disabled={!hasPrev}>
        Prev
      </button>
      <span>Page {page}</span>
      <button className="btn" onClick={onNext} disabled={!hasNext}>
        Next
      </button>
    </div>
  );
}
