import Pagination from "react-bootstrap/Pagination";

export default function CustomPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = [];

for (
  let i = Math.max(1, currentPage - 2);
  i <= Math.min(totalPages, currentPage + 2);
  i++
) {
  pages.push(i);
}

 return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />

      {currentPage > 3 && (
        <>
          <Pagination.Item onClick={() => onPageChange(1)}>
            1
          </Pagination.Item>
          <Pagination.Ellipsis disabled />
        </>
      )}

      {pages.map((page) => (
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => onPageChange(page)}
        >
          {page}
        </Pagination.Item>
      ))}

      {currentPage < totalPages - 2 && (
        <>
          <Pagination.Ellipsis disabled />
          <Pagination.Item onClick={() => onPageChange(totalPages)}>
            {totalPages}
          </Pagination.Item>
        </>
      )}

      <Pagination.Next
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </Pagination>
  );
}