const Pagination = ({ next, prev, loadData }) => {
  return (
    <div className="pagination">
      <button disabled={!prev} onClick={() => loadData(prev)}>
        Prev
      </button>
      <button disabled={!next} onClick={() => loadData(next)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;