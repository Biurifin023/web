import leftSvg from '../assets/left.svg'
import rightSvg from '../assets/right.svg'
import { Button } from "./Button";

type Props = {
    current: number
    total: number
    onNext: () => void
    onPrevious: () => void
}

export function Pagination({current, total, onNext, onPrevious } : Props) {
    return (
        <div className="flex justify-center flex-1 items-center gap-2">
            <Button variant="iconSmall" onClick={onPrevious} disabled={current === 1}>
                <img src={leftSvg} alt="Página anterior" />
            </Button>

            <span className="text-sm text-gray-200">
                {current}/{total}
            </span>

            <Button variant="iconSmall" onClick={onNext} disabled={current === total}>
                <img src={rightSvg} alt="Próxima página" />
            </Button>
        </div>
    )
}