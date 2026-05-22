class WebSocketManager:
    async def connect(self, websocket):
        await websocket.accept()