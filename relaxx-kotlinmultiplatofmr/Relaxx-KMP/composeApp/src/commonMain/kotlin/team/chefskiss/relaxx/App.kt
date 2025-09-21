package team.chefskiss.relaxx

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import org.jetbrains.compose.ui.tooling.preview.Preview

@Composable
@Preview
fun App() {
    MaterialTheme {
        var displayText by remember { mutableStateOf("Hello!") }
        Column(
            modifier = Modifier
                .background(MaterialTheme.colorScheme.primaryContainer)
                .safeContentPadding()
                .fillMaxSize(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(displayText, modifier = Modifier.padding(bottom = 32.dp))
            Row {
                Button(onClick = { displayText = "First button pressed" }) {
                    Text("Button 1")
                }
                Spacer(modifier = Modifier.width(16.dp))
                Button(onClick = { displayText = "Second button pressed" }) {
                    Text("Button 2")
                }
            }
        }
    }
}