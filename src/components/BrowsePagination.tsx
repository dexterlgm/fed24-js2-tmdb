import { Button, Container, Pagination } from "react-bootstrap";

interface BrowsePaginationProps {
	page: number;
	last_page: number;
	onPageSwitch: (pageNum: string) => void;
}

const BrowsePagination: React.FC<BrowsePaginationProps> = ({
	page,
	last_page,
	onPageSwitch,
}) => {
	console.log("pagination", page);
	return (
		<Container className="w-100 pt-4 d-flex justify-content-center">
			<Pagination>
				{/* Previous */}
				<Pagination.Prev
					as={Button}
					onClick={() => onPageSwitch(String(page - 1))}
					disabled={page === 1}
				/>
				{/* First page num*/}
				{page > 1 && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch("1")}
					>
						{1}
					</Pagination.Item>
				)}
				{/* Divider */}
				{page > 3 && <Pagination.Ellipsis as={Button} />}
				{/* Back 2 */}
				{page > 3 && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch(String(page - 2))}
					>
						{page - 2}
					</Pagination.Item>
				)}
				{/* Back 1 */}
				{page > 2 && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch(String(page - 1))}
					>
						{page - 1}
					</Pagination.Item>
				)}
				{/* Current */}
				<Pagination.Item as={Button} active>
					{page}
				</Pagination.Item>
				{/* Forward 1 */}
				{page < last_page && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch(String(page + 1))}
					>
						{page + 1}
					</Pagination.Item>
				)}

				{/* Forward 2 */}
				{page < last_page - 1 && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch(String(page + 2))}
					>
						{page + 2}
					</Pagination.Item>
				)}

				{/* Divider */}

				{page < last_page - 2 && <Pagination.Ellipsis as={Button} />}
				{/* Last page num */}
				{page < last_page - 2 && (
					<Pagination.Item
						as={Button}
						onClick={() => onPageSwitch(String(last_page))}
					>
						{last_page}
					</Pagination.Item>
				)}
				<Pagination.Next
					as={Button}
					onClick={() => onPageSwitch(String(page + 1))}
					disabled={page === last_page}
				/>
			</Pagination>
		</Container>
	);
};

export default BrowsePagination;
