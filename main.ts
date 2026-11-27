// @ts-ignore
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 160
    export const ARCADE_SCREEN_HEIGHT = 128
}

namespace SpriteKind {
    export const Piece = SpriteKind.create()
    export const Selector = SpriteKind.create()
    export const Captured = SpriteKind.create()
}

// Helper: builds a 16x16 image from an array of 16 row strings (immune to paste formatting!)
function make16x16(rows: string[]): Image {
    let im = image.create(16, 16)
    const hexChars = ".123456789abcdef"
    for (let y = 0; y < 16; y++) {
        let row = rows[y]
        for (let x = 0; x < 16; x++) {
            let c = hexChars.indexOf(row.charAt(x))
            if (c > 0) im.setPixel(x, y, c)
        }
    }
    return im
}

// --- 16x16 WOOD & CREAM BOARD TILES ---
const lightTile = make16x16([
    "111111111111111d",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "1ddddddddddddddd",
    "dddddddddddddddc"
])

const darkTile = make16x16([
    "444444444444444e",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "4eeeeeeeeeeeeeee",
    "eeeeeeeeeeeeeeec"
])

const lightHighlight = make16x16([
    "7777777777777777",
    "77dddddddddddd77",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "7ddddd7777ddddd7",
    "7ddddd7557ddddd7",
    "7ddddd7557ddddd7",
    "7ddddd7777ddddd7",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "7dddddddddddddd7",
    "77dddddddddddd77",
    "7777777777777777"
])

const darkHighlight = make16x16([
    "7777777777777777",
    "77eeeeeeeeeeee77",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeee7777eeeee7",
    "7eeeee7557eeeee7",
    "7eeeee7557eeeee7",
    "7eeeee7777eeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "7eeeeeeeeeeeeee7",
    "77eeeeeeeeeeee77",
    "7777777777777777"
])

// --- 3D SHADED PIECE SPRITES ---
function drawPiece(pType: string, color: string): Image {
    let rows: string[] = []
    if (pType == "pawn") {
        rows = [
            "................",
            "......ffff......",
            ".....f11dbf.....",
            ".....f1ddbf.....",
            ".....fddbbf.....",
            "......fdbf......",
            ".....f1ddbf.....",
            "......fdbf......",
            "......fdbf......",
            ".....f1ddbf.....",
            "....f1dddbbf....",
            "...f1dddddbbf...",
            "...fbbbbbbbbf...",
            "....ffffffff....",
            "................",
            "................"
        ]
    } else if (pType == "rook") {
        rows = [
            "................",
            "...ff.ffff.ff...",
            "...f1ff1dbffbf..",
            "...f1dddddbbbf..",
            "....f1ddddbbf...",
            ".....f1ddbbf....",
            ".....f1ddbbf....",
            ".....f1ddbbf....",
            ".....f1ddbbf....",
            ".....f1ddbbf....",
            "....f1ddddbbf...",
            "...f1ddddddbbf..",
            "..f1ddddddddbbf.",
            "..fbbbbbbbbbbbf.",
            "...fffffffffff..",
            "................"
        ]
    } else if (pType == "knight") {
        rows = [
            "......fff.......",
            ".....f11dff.....",
            "....f11dddbf....",
            "...f1f1ddddbf...",
            "..f1ddddddddbf..",
            "..fbbdd1ddddbf..",
            "...fff.f1ddbf...",
            "......f1dddbf...",
            ".....f1dddbbf...",
            "....f1ddddbbf...",
            "....f1ddddbbf...",
            "...f1ddddddbf...",
            "..f1dddddddbbf..",
            "..fbbbbbbbbbbf..",
            "...ffffffffff...",
            "................"
        ]
    } else if (pType == "bishop") {
        rows = [
            ".......ff.......",
            "......f1bf......",
            ".....f1ddbf.....",
            "....f1dfddbf....",
            "....f1fdddbf....",
            "....f1dddbbf....",
            ".....f1ddbf.....",
            "......fdbf......",
            ".....f1ddbf.....",
            "......fdbf......",
            ".....f1ddbf.....",
            "....f1dddbbf....",
            "..f1dddddddbbf..",
            "..fbbbbbbbbbbf..",
            "...ffffffffff...",
            "................"
        ]
    } else if (pType == "queen") {
        rows = [
            ".......ff.......",
            "..f..f.f1f.f..f.",
            "..f1ff1fdf1ffbf.",
            "..f1d1dddddbdbf.",
            "...f1ddddddbbf..",
            "...f1ddddddbbf..",
            "....f1ddddbbf...",
            "....f1ddddbbf...",
            ".....f1ddbbf....",
            ".....f1ddbbf....",
            "....f1ddddbbf...",
            "...f1ddddddbbf..",
            "..f1ddddddddbbf.",
            "..fbbbbbbbbbbbf.",
            "...fffffffffff..",
            "................"
        ]
    } else {
        rows = [
            ".......ff.......",
            "......f1bf......",
            ".....f11bbf.....",
            "......f1bf......",
            "...fff1ddbfff...",
            "..f1ddddddddbf..",
            "..f1ddddddddbf..",
            "...f1ddddddbf...",
            "....f1ddddbf....",
            ".....f1ddbf.....",
            "....f1ddddbf....",
            "...f1ddddddbf...",
            "..f1ddddddddbf..",
            "..fbbbbbbbbbbf..",
            "...ffffffffff...",
            "................"
        ]
    }

    let icon = make16x16(rows)
    if (color == "white") {
        icon.replace(13, 1)
        icon.replace(11, 13)
    } else {
        icon.replace(1, 11)
        icon.replace(13, 12)
        icon.replace(11, 15)
    }
    return icon
}

// --- GAME STATE ---
let turn = "white"
let selectedPiece: Sprite = null
let epCol = -1
let epRow = -1
let whitePoints = 0
let blackPoints = 0
let whiteCapturedCount = 0
let blackCapturedCount = 0

// Create 8x8 Tilemap
let boardMap = tiles.createTilemap(
    hex`0800080000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000`,
    image.create(8, 8),
    [lightTile, darkTile, lightHighlight, darkHighlight],
    TileScale.Sixteen
)
tiles.setCurrentTilemap(boardMap)

function clearHighlights() {
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            let loc = tiles.getTileLocation(c, r)
            if ((r + c) % 2 == 0) {
                tiles.setTileAt(loc, lightTile)
            } else {
                tiles.setTileAt(loc, darkTile)
            }
        }
    }
}
clearHighlights()

// --- SPAWN PIECES ---
function spawnPiece(pType: string, color: string, col: number, row: number) {
    let p = sprites.create(drawPiece(pType, color), SpriteKind.Piece)
    p.data["type"] = pType
    p.data["color"] = color
    p.data["col"] = col
    p.data["row"] = row
    p.data["moved"] = false
    tiles.placeOnTile(p, tiles.getTileLocation(col, row))
    p.z = 2
}

const backRank = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"]
for (let c = 0; c < 8; c++) {
    spawnPiece(backRank[c], "black", c, 0)
    spawnPiece("pawn", "black", c, 1)
    spawnPiece("pawn", "white", c, 6)
    spawnPiece(backRank[c], "white", c, 7)
}

// --- CORNER-BRACKET GRID SELECTOR ---
let cursorCol = 4
let cursorRow = 6
let selector = sprites.create(make16x16([
    "5555........5555",
    "5222........2225",
    "52............25",
    "52............25",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "52............25",
    "52............25",
    "5222........2225",
    "5555........5555"
]), SpriteKind.Selector)
selector.z = 10
tiles.placeOnTile(selector, tiles.getTileLocation(cursorCol, cursorRow))

function moveCursor(dc: number, dr: number) {
    cursorCol = Math.clamp(0, 7, cursorCol + dc)
    cursorRow = Math.clamp(0, 7, cursorRow + dr)
    tiles.placeOnTile(selector, tiles.getTileLocation(cursorCol, cursorRow))
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    moveCursor(-1, 0)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    moveCursor(1, 0)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    moveCursor(0, -1)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    moveCursor(0, 1)
})

// --- BOARD HELPERS ---
function sign(n: number): number {
    if (n > 0) return 1
    if (n < 0) return -1
    return 0
}

function getPieceAt(col: number, row: number): Sprite {
    for (let p of sprites.allOfKind(SpriteKind.Piece)) {
        if (p.data["col"] == col && p.data["row"] == row) {
            return p
        }
    }
    return null
}

function getPieceValue(pType: string): number {
    if (pType == "pawn") return 1
    if (pType == "knight" || pType == "bishop") return 3
    if (pType == "rook") return 5
    if (pType == "queen") return 9
    return 0
}

function isPathClear(c1: number, r1: number, c2: number, r2: number): boolean {
    let stepC = sign(c2 - c1)
    let stepR = sign(r2 - r1)
    let currC = c1 + stepC
    let currR = r1 + stepR
    while (currC != c2 || currR != r2) {
        if (getPieceAt(currC, currR) != null) return false
        currC += stepC
        currR += stepR
    }
    return true
}


function canAttackSquare(piece: Sprite, toCol: number, toRow: number, checkEnPassant: boolean): boolean {
    let fromCol: number = piece.data["col"]
    let fromRow: number = piece.data["row"]
    if (fromCol == toCol && fromRow == toRow) return false
    let pType: string = piece.data["type"]
    let color: string = piece.data["color"]
    let target = getPieceAt(toCol, toRow)
    if (target != null && target.data["color"] == color) return false
    let dc = toCol - fromCol
    let dr = toRow - fromRow
    let absC = Math.abs(dc)
    let absR = Math.abs(dr)
    if (pType == "pawn") {
        let dir = color == "white" ? -1 : 1
        let startRow = color == "white" ? 6 : 1
        if (dc == 0 && dr == dir && target == null) return true
        if (dc == 0 && dr == dir * 2 && fromRow == startRow && target == null && getPieceAt(fromCol, fromRow + dir) == null) return true
        if (absC == 1 && dr == dir) {
            if (target != null && target.data["color"] != color) return true
            if (checkEnPassant && toCol == epCol && toRow == epRow) return true
        }
        return false
    } else if (pType == "rook") {
        return (dc == 0 || dr == 0) && isPathClear(fromCol, fromRow, toCol, toRow)
    } else if (pType == "bishop") {
        return (absC == absR) && isPathClear(fromCol, fromRow, toCol, toRow)
    } else if (pType == "queen") {
        return (dc == 0 || dr == 0 || absC == absR) && isPathClear(fromCol, fromRow, toCol, toRow)
    } else if (pType == "knight") {
        return (absC == 2 && absR == 1) || (absC == 1 && absR == 2)
    } else if (pType == "king") {
        return absC <= 1 && absR <= 1
    }
    return false
}
function isKingInCheck(color: string): boolean {
    let king: Sprite = null
    for (let p of sprites.allOfKind(SpriteKind.Piece)) {
        if (p.data["color"] == color && p.data["type"] == "king") {
            king = p
            break
        }
    }
    if (king == null) return false
    let kCol: number = king.data["col"]
    let kRow: number = king.data["row"]
    for (let enemy of sprites.allOfKind(SpriteKind.Piece)) {
        if (enemy.data["color"] != color) {
            if (canAttackSquare(enemy, kCol, kRow, false)) {
                return true
            }
        }
    }
    return false
}
function isLegalMove(piece: Sprite, toCol: number, toRow: number): boolean {
    if (!canAttackSquare(piece, toCol, toRow, true)) return false
    let origCol: number = piece.data["col"]
    let origRow: number = piece.data["row"]
    let color: string = piece.data["color"]
    let target = getPieceAt(toCol, toRow)
    let epTarget: Sprite = null
    if (piece.data["type"] == "pawn" && toCol == epCol && toRow == epRow && target == null) {
        epTarget = getPieceAt(toCol, origRow)
    }
    piece.data["col"] = toCol
    piece.data["row"] = toRow
    if (target != null) { target.data["col"] = -99 }
    if (epTarget != null) { epTarget.data["col"] = -99 }
    let inCheck = isKingInCheck(color)
    piece.data["col"] = origCol
    piece.data["row"] = origRow
    if (target != null) { target.data["col"] = toCol }
    if (epTarget != null) { epTarget.data["col"] = toCol }
    return !inCheck
}
function highlightLegalMoves(piece: Sprite) {
    clearHighlights()
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (isLegalMove(piece, c, r)) {
                let loc = tiles.getTileLocation(c, r)
                if ((r + c) % 2 == 0) {
                    tiles.setTileAt(loc, lightHighlight)
                } else {
                    tiles.setTileAt(loc, darkHighlight)
                }
            }
        }
    }
}
function countAllLegalMoves(color: string): number {
    let total = 0
    for (let p of sprites.allOfKind(SpriteKind.Piece)) {
        if (p.data["color"] == color) {
            for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                    if (isLegalMove(p, c, r)) total++
                }
            }
        }
    }
    return total
}
function capturePiece(target: Sprite, capturerColor: string) {
    let pts = getPieceValue(target.data["type"])
    target.setKind(SpriteKind.Captured)
    target.data["col"] = -99
    target.data["row"] = -99
    target.scale = 0.6
    if (capturerColor == "white") {
        whitePoints += pts
        target.setPosition(136 + (whiteCapturedCount % 2) * 10, 20 + Math.idiv(whiteCapturedCount, 2) * 10)
        whiteCapturedCount++
    } else {
        blackPoints += pts
        target.setPosition(136 + (blackCapturedCount % 2) * 10, 80 + Math.idiv(blackCapturedCount, 2) * 10)
        blackCapturedCount++
    }
    info.setScore(whitePoints - blackPoints)
}
// --- PRESS A TO SELECT OR MOVE ---
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let c = cursorCol
    let r = cursorRow
    let loc = tiles.getTileLocation(c, r)
    if (selectedPiece != null && (tiles.tileAtLocationEquals(loc, lightHighlight) || tiles.tileAtLocationEquals(loc, darkHighlight))) {
        let origCol: number = selectedPiece.data["col"]
        let origRow: number = selectedPiece.data["row"]
        let pType: string = selectedPiece.data["type"]
        let target = getPieceAt(c, r)
        if (target != null) {
            capturePiece(target, turn)
        }
        if (pType == "pawn" && c == epCol && r == epRow && target == null) {
            let epPawn = getPieceAt(c, origRow)
            if (epPawn != null) capturePiece(epPawn, turn)
        }
        if (pType == "pawn" && Math.abs(r - origRow) == 2) {
            epCol = c
            epRow = Math.idiv(origRow + r, 2)
        } else {
            epCol = -1
            epRow = -1
        }
        selectedPiece.data["col"] = c
        selectedPiece.data["row"] = r
        selectedPiece.data["moved"] = true
        tiles.placeOnTile(selectedPiece, loc)
        if (pType == "pawn" && (r == 0 || r == 7)) {
            selectedPiece.data["type"] = "queen"
            selectedPiece.setImage(drawPiece("queen", turn))
        }
        selectedPiece = null
        clearHighlights()
        turn = turn == "white" ? "black" : "white"
        let legalMovesLeft = countAllLegalMoves(turn)
        if (legalMovesLeft == 0) {
            if (isKingInCheck(turn)) {
                let winner = turn == "white" ? "Black" : "White"
                game.splash("Checkmate! " + winner + " wins!", "W:" + whitePoints + " B:" + blackPoints)
                game.over(true)
            } else {
                game.splash("Stalemate! Draw!", "W:" + whitePoints + " B:" + blackPoints)
                game.reset()
            }
        }
        return
    }
    let clicked = getPieceAt(c, r)
    if (clicked != null && clicked.data["color"] == turn) {
        selectedPiece = clicked
        highlightLegalMoves(selectedPiece)
    } else {
        selectedPiece = null
        clearHighlights()
    }
})

